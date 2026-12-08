# Message Logging with MyLog for NodeJS


## Description

MyLog is a simple, configurable message logger for NodeJS-projects.

features of MyLog:
* singleton class implementation.
* multiple log-level implementation.
* configurable log-file size limitation.
* configurable file message logging.
* configurable file console logging.

MyLog can be easyly implemented into existing NodeJS-projects.
use MyLog at your own risk.


## Dependencies

MyLog includes only common standard libraries.


## Installation

example how to implement MyLog into an existing cpp-project:
```
#include "MyLog.h"
static MyLog& myLog = MyLog::getSingleton();


int main(int argc, char* argv[])
{
  myLog.enableFile(true);            // enable message writings to file...
  myLog.setFilename("./MyLog.log");  // set the name and path of the log-file...
  myLog.setMaxFileSize(0xfff);       // set the maximum size of the log-file...

  myLog.enableConsole(true);         // enable message writings to console...

  // enabling log-levels...
  myLog.enableDebug(true);
  myLog.enableOutput(true);
  myLog.enableError(true);
  myLog.enableWarning(true);
  
  // write some messages to all log-levels...
  myLog.doDebug("Main::main()");

  myLog.doDebug("Main::main(): this is a debug message...");
  myLog.doOutput("Main::main(): this is an output message...");
  myLog.doError("Main::main(): this is an error message...");
  myLog.doWarning("Main::main(): this is a warning message...");

  return 0;
}
```

refer to the complete code example with "MyLog.js", "Main.js" and "MySubclass.js".


## Acknowledgments

my inspirations:
* Apaches 'Log4j' for Java.


