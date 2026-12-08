#!/usr/bin/node

/*****************************************************
 * File: Main.js
 * Purpose: sipnet using MyLog for logging messages...
 ****************************************************/

'use strict';


// dynamic import using ES6...
let
{
  MyLog
} = await import("./MyLog.js");


import
{
  MySubclass
}
from "./MySubclass.js";
var mySubclass = new MySubclass();


/*****************************************/


function main()
{
  global.myLog = new MyLog("MyLog.log");  // declaring 'myLog' as a global instance...
  
  global.myLog.setFileEnable(true);
  global.myLog.setLevelDebug(true);
  global.myLog.setLevelError(true);
  global.myLog.setLevelWarning(true);
  global.myLog.setLevelOutput(true);

  // write some messages to some log-levels...
  global.myLog.debug("main()");

  global.myLog.debug("this is a debug message...");
  global.myLog.output("this is an output message...");
  global.myLog.error("this is an error message...");
  global.myLog.warning("this is a warning message...");

  mySubclass.displayMessages();  // illustrating message logging within a subclass...
}


main();


