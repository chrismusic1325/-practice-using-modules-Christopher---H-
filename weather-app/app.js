const yargs = require("yargs");
const chalk = require("chalk");

/*
Written Response:

package.json helps manage the project by listing important information about the app
and the dependencies it needs, such as yargs and chalk. This allows other developers
to install the same packages needed to run the project.

The node_modules folder should not be included in version control because it can be
very large and can be recreated by npm. Instead of uploading node_modules to GitHub,
we list dependencies in package.json.

Running npm install reinstalls all dependencies listed in package.json. This is
important in collaborative projects because anyone who clones the repo can run
npm install and get the packages needed to make the app work.
*/

const weatherData = {
  "New York": {
    temperature: "72°F",
    condition: "Partly cloudy",
    humidity: "60%"
  },
  "Chicago": {
    temperature: "68°F",
    condition: "Windy",
    humidity: "55%"
  },
  "Miami": {
    temperature: "85°F",
    condition: "Sunny",
    humidity: "70%"
  },
  "St. Louis": {
    temperature: "75°F",
    condition: "Clear skies",
    humidity: "58%"
  }
};

const argv = yargs
  .option("city", {
    alias: "c",
    description: "City name to get weather for",
    type: "string",
    demandOption: true
  })
  .help()
  .argv;

function getWeather(city) {
  return weatherData[city] || {
    temperature: "Unavailable",
    condition: "No simulated data found for this city",
    humidity: "Unavailable"
  };
}

const city = argv.city;
const weather = getWeather(city);

console.log(chalk.blue.bold(`Weather Summary for ${city}`));
console.log(chalk.green(`Temperature: ${weather.temperature}`));
console.log(chalk.yellow(`Condition: ${weather.condition}`));
console.log(chalk.cyan(`Humidity: ${weather.humidity}`));
