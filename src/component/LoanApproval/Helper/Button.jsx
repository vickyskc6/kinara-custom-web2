import React, { Component } from "react";
import { Button } from "antd";
import { withRouter } from "react-router";
import "../LoanApproval.css";
export class ButtonToBeUsed extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  changeLink = () => {

    this.props.clickChange(this.props.text)

  }
  
  render() {
    const style = {
      fontSize: /^[A-Za-z ]+$/.test(this.props.text)?'':'15px',
      overflow: 'visible',
      wordBreak:'break-word'
    }
    return (
      <Button
        type="primary"
        shape="round"
        size={"large"}
        style={this.props.styles}
        onClick={this.changeLink}
      >
        <span className={`${this.props.spanClassName}`} style={style}>{this.props.text}</span>
      </Button>
    );
  }
}

export default withRouter(ButtonToBeUsed);
