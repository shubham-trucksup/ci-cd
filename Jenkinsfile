pipeline {
  agent any
  tools { nodejs 'node20' }

  environment {
    NEXT_TELEMETRY_DISABLED = '1'
    CI = 'true'
  }

  stages {
    stage('Install') {
      steps { sh 'npm ci' }
    }

    stage('Lint') {
      steps { sh 'npm run lint --if-present' }
    }

    stage('Test') {
      steps { sh 'npm test --if-present' }
    }

    stage('Build') {
      steps { sh 'npm run build' }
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
  }

  post {
    always { cleanWs() }
  }
}
