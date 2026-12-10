
def publishGitHubCheck(String checkName, String conclusion, String summary) {
  publishChecks(
    name: checkName,
    title: "${checkName} - ${conclusion}",
    summary: summary,
    text: "Commit: ${env.GIT_COMMIT}\nJenkins Build: ${env.BUILD_URL}",
    status: 'COMPLETED',
    conclusion: conclusion,
    detailsURL: env.BUILD_URL
  )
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
    stage('Install') {
      steps {
        sh 'npm ci'
      }
      post {
        success {
          script {
            publishGitHubCheck('Install', 'SUCCESS', 'Dependencies installed successfully.')
          }
        }
        failure {
          script {
            publishGitHubCheck('Install', 'FAILURE', 'Dependency installation failed.')
          }
        }
        aborted {
          script {
            publishGitHubCheck('Install', 'CANCELLED', 'Dependency installation was cancelled.')
          }
        }
      }
    }

    stage('Lint') {
      steps {
        sh 'npm run lint --if-present'
      }
      post {
        success {
          script {
            publishGitHubCheck('Lint', 'SUCCESS', 'Lint checks passed.')
          }
        }
        failure {
          script {
            publishGitHubCheck('Lint', 'FAILURE', 'Lint checks failed.')
          }
        }
        aborted {
          script {
            publishGitHubCheck('Lint', 'CANCELLED', 'Lint stage was cancelled.')
          }
        }
      }
    }

    stage('Test') {
      steps {
        sh 'npm test --if-present'
      }
      post {
        success {
          script {
            publishGitHubCheck('Test', 'SUCCESS', 'Tests completed successfully.')
          }
        }
        failure {
          script {
            publishGitHubCheck('Test', 'FAILURE', 'Tests failed.')
          }
        }
        aborted {
          script {
            publishGitHubCheck('Test', 'CANCELLED', 'Test stage was cancelled.')
          }
        }
      }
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
      post {
        success {
          script {
            publishGitHubCheck('SonarQube Scan', 'SUCCESS', 'SonarQube scan completed.')
          }
        }
        failure {
          script {
            publishGitHubCheck('SonarQube Scan', 'FAILURE', 'SonarQube scan failed.')
          }
        }
        aborted {
          script {
            publishGitHubCheck('SonarQube Scan', 'CANCELLED', 'SonarQube scan was cancelled.')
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
      post {
        success {
          script {
            publishGitHubCheck('Quality Gate', 'SUCCESS', 'SonarQube Quality Gate passed.')
          }
        }
        failure {
          script {
            publishGitHubCheck('Quality Gate', 'FAILURE', 'SonarQube Quality Gate failed.')
          }
        }
        aborted {
          script {
            publishGitHubCheck('Quality Gate', 'CANCELLED', 'Quality Gate was cancelled or timed out.')
          }
        }
      }
    }

    stage('Docker Build') {
      steps {
        script {
          env.TAG = env.GIT_COMMIT.take(7)
        }
        sh 'docker build -t $IMAGE:$TAG -t $IMAGE:latest .'
      }
      post {
        success {
          script {
            publishGitHubCheck('Docker Build', 'SUCCESS', 'Docker image built successfully.')
          }
        }
        failure {
          script {
            publishGitHubCheck('Docker Build', 'FAILURE', 'Docker image build failed.')
          }
        }
        aborted {
          script {
            publishGitHubCheck('Docker Build', 'CANCELLED', 'Docker build was cancelled.')
          }
        }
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
      post {
        success {
          script {
            publishGitHubCheck('Deploy', 'SUCCESS', 'Application deployed successfully.')
          }
        }
        failure {
          script {
            publishGitHubCheck('Deploy', 'FAILURE', 'Application deployment failed.')
          }
        }
        aborted {
          script {
            publishGitHubCheck('Deploy', 'CANCELLED', 'Deployment was cancelled.')
          }
        }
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
      post {
        success {
          script {
            publishGitHubCheck('Smoke Test', 'SUCCESS', 'Application health check passed.')
          }
        }
        failure {
          script {
            publishGitHubCheck('Smoke Test', 'FAILURE', 'Application health check failed.')
          }
        }
        aborted {
          script {
            publishGitHubCheck('Smoke Test', 'CANCELLED', 'Smoke test was cancelled.')
          }
        }
      }
    }
  }

  post {
    success {
      script {
        publishGitHubCheck('Jenkins CI/CD Pipeline', 'SUCCESS', 'All pipeline stages completed successfully.')
      }
      sh 'docker image prune -f || true'
    }

    failure {
      script {
        publishGitHubCheck('Jenkins CI/CD Pipeline', 'FAILURE', 'One or more pipeline stages failed.')
      }
    }

    aborted {
      script {
        publishGitHubCheck('Jenkins CI/CD Pipeline', 'CANCELLED', 'Pipeline execution was cancelled.')
      }
    }

    always {
      cleanWs()
    }
  }
}
