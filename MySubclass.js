/*******************************************************************
 * File: MySubclass.js
 * Purpose: illustration how to implement logging in subclasses...
 *******************************************************************/

'use strict';


/******************************/

class MySubclass
{
  /**
   * write some messages to all log-levels...
   */
  displayMessages()
  {
    myLog.debug("displayMessages()");

    myLog.debug("this is a debug message...");
    myLog.output("this is an output message...");
    myLog.error("this is an error message...");
    myLog.warning("this is a warning message...");
  }

}


/**********************************************/

// exporting module using ES6 syntax...
export
{
  MySubclass
};

