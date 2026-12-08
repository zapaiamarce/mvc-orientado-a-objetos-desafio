import { ContactsController, ContactsControllerOptions } from "./controllers";
import minimist = require("minimist");

function parseaParams(argv: string[]): ContactsControllerOptions {
  const {
    action: actionValue,
    _: _positionalArgs,
    ...params
  } = minimist(argv.slice(2));

  const action = (actionValue as ContactsControllerOptions["action"]) || null;

  return { action, params };
}

function main() {
  const options = parseaParams(process.argv);
  const controller = new ContactsController();
  const response = controller.processOptions(options);

  console.log(response);
}

main();
