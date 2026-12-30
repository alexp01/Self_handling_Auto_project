// Local Jenkins job: builds the Dockerfile and runs the tests in it
pipeline {
  agent {
    node {
      label ''
      // Use the project folder itself, no Git checkout
      customWorkspace '/Users/alexandrupostole/Documents/GitHub/Self_handling_Auto_project'
    }
  }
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
        sh 'docker build --secret id=ca,src=/Users/alexandrupostole/.zscaler-root.pem -t playwright-tests .'
      }
    }
    stage('Tests') {
      steps {
        sh 'rm -rf allure-report jenkins-report && mkdir -p jenkins-report/allure-results'
        sh 'docker run --rm --init --ipc=host -v "$PWD/allure-report:/app/allure-report" -v "$PWD/jenkins-report/allure-results:/app/allure-results" playwright-tests ${TESTS:+"$TESTS"}'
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
