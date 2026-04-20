// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract SimpleStorageA1 {
    uint256 public value;
    uint256 public counter;
    string public message;

    event ValueUpdated(uint256 newValue);
    event CounterIncremented(uint256 newCounter);
    event MessageUpdated(string newMessage);

    function setValue(uint256 _value) public {
        value = _value;
        emit ValueUpdated(_value);
    }

    function incrementCounter() public {
        counter += 1;
        emit CounterIncremented(counter);
    }

    function setMessage(string memory _msg) public {
        message = _msg;
        emit MessageUpdated(_msg);
    }

    function getState() public view returns (uint256, uint256, string memory) {
        return (value, counter, message);
    }
}
