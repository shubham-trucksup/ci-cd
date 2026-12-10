def updateGitHubStatus(String status, String description) {
  withCredentials([string(
    credentialsId: 'github-commit-token',
    variable: 'GITHUB_TOKEN'
  )]) {
    sh """
      curl -fsS -X POST \
        -H "Authorization: Bearer \$GITHUB_TOKEN" \
        -H "Accept: application/vnd.github+json" \
        https://api.github.com/repos/shubham-trucksup/ci-cd/statuses/${env.GIT_COMMIT} \
        -d '{
          "state": "${status}",
          "context": "Jenkins CI/CD",
          "description": "${description}",
          "target_url": "${env.BUILD_URL}"
        }'
    """
  }
}

pipeline {
  agent any
  tools { nodejs 'node24' }

  environment {
    NEXT_TELEMETRY_DISABLED = '1'
    CI = 'true'
    IMAGE = 'lfo-web'
    CONTAINER = 'lfo-web'
    NETWORK = 'cicd_default'
  }

  stages {
    stage('GitHub - Pending') {
      steps {
        script {
          updateGitHubStatus(
            'pending',
            'Jenkins pipeline is running'
          )
        }
      }
    }

    stage('Install') {
      steps { sh 'npm ci' }
    }

    stage('Lint') {
      steps { sh 'npm run lint --if-present' }
    }

    stage('Test') {
      steps { sh 'npm test --if-present' }
    }

    stage('SonarQube Scan') {
      steps {
        script {
          def scannerHome = tool 'sonar-scanner'
          withSonarQubeEnv('sonarqube') {
            sh "${scannerHome}/bin/sonar-scanner"
          }
        }
      }
    }

    stage('Quality Gate') {
      steps {
        timeout(time: 5, unit: 'MINUTES') {
          waitForQualityGate abortPipeline: true
        }
      }
    }

    stage('Docker Build') {
      steps {
        script { env.TAG = env.GIT_COMMIT.take(7) }
        sh 'docker build -t $IMAGE:$TAG -t $IMAGE:latest .'
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          docker rm -f $CONTAINER || true
          docker run -d --name $CONTAINER \
            --restart unless-stopped \
            --network $NETWORK \
            $IMAGE:$TAG
        '''
      }
    }

    stage('Smoke Test') {
      steps {
        sh '''
          sleep 10
          docker run --rm --network $NETWORK curlimages/curl:latest \
            -fsS -o /dev/null -w "HTTP %{http_code}\\n" http://$CONTAINER:3000
        '''
      }
    }
  }

  post {
    success {
      script {
        updateGitHubStatus(
          'success',
          'Build, quality gate and deployment successful'
        )
      }
      sh 'docker image prune -f || true'
    }

    failure {
      script {
        updateGitHubStatus(
          'failure',
          'Jenkins pipeline failed'
        )
      }
    }

    aborted {
      script {
        updateGitHubStatus(
          'error',
          'Jenkins pipeline was aborted'
        )
      }
    }

    always {
      cleanWs()
    }
  }
}
