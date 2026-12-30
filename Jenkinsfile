// Local Jenkins job: reads this file and the tests from Git, builds the Dockerfile and runs the tests in it
pipeline {
  agent any
  parameters {
    string(name: 'TESTS', defaultValue: '', description: 'e.g. tests/todo.spec.ts, empty = all')
  }
  options {
    timeout(time: 30, unit: 'MINUTES')
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '30'))
  }
  environment {
    PATH = "/usr/local/bin:${env.PATH}"
  }
  stages {
    stage('Build image') {
      steps {
        sh 'docker build --secret id=ca,src="$HOME/.zscaler-root.pem" -t playwright-tests .'
      }
    }
    stage('Tests') {
      steps {
        sh 'rm -rf jenkins-report && mkdir -p jenkins-report/allure-results'
        sh 'docker run --rm --init --ipc=host -v "$PWD/jenkins-report/allure-results:/app/allure-results" playwright-tests ${TESTS:+"$TESTS"}'
      }
    }
  }
  post {
    always {
      // Separate folder: the Allure plugin is unreliable next to allurerc.mjs
      dir('jenkins-report') {
        allure includeProperties: false, results: [[path: 'allure-results']]
      }
    }
  }
}
