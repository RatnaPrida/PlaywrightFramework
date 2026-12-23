pipeline {

    agent any

    environment {
        CI = 'true'
    }

    options {
        timestamps()
        timeout(time: 60, unit: 'MINUTES')
    }

    stages {

        stage('Git Checkout') {

            steps {

                echo 'Downloading project from GitHub'

                checkout scm
            }
        }

        stage('Check Environment') {

            steps {

                bat 'node -v'

                bat 'npm -v'

                bat 'git --version'
            }
        }

        stage('Install Dependencies') {

            steps {

                echo 'Installing npm dependencies'

                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {

            steps {

                echo 'Installing Chromium'

                bat 'npx playwright install chromium'
            }
        }

        stage('Execute Cucumber Tests') {

            steps {

                echo 'Executing Playwright Cucumber Tests'

                bat 'npm run test:cucumber'
            }
        }

    }

	stage('Generate Allure Report') {

    steps {

        echo 'Generating Allure Report'

        allure([
            includeProperties: false,
            jdk: '',
            results: [[path: 'allure-results']]
        ])

    }
}

    post {

        always {

            junit allowEmptyResults: true,
                  testResults: 'Reports/CucumberXMLReport.xml'

            archiveArtifacts artifacts:
                'Reports/*.html,Reports/*.json,allure-results/**',
                allowEmptyArchive: true
        }

        success {

            echo 'Playwright Execution SUCCESS'
        }

        failure {

            echo 'Playwright Execution FAILED'
        }

    }

}