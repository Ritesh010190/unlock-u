const sonarqubeScanner = require("sonarqube-scanner");

sonarqubeScanner (
  {
    serverUrl : 'https://ci-builds.compunnel.com/sonar',
    token : "93b5c0fc414ec27ae0a9ece16ac59bf105ed41aa",
    options: {
      'sonar.projectName': 'ork-frontend-dev',
      'sonar.projectKey': 'ork-frontend-dev',
      'sonar.projectDescription': 'Description for "ork-frontend-dev" project...',
      'sonar.sources': './src',
      'sonar.tests': './src'
    }
  },
  () => process.exit()
)