import { setupSignalHandlers } from "./setup-signal-handlers";
import { printHeader } from "./print-header";
import { prompt } from "./prompt";

setupSignalHandlers();
printHeader();
prompt();
