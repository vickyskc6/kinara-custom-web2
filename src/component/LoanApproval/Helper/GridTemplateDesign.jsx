import React, { Component } from "react";
import { Row, Col } from "antd";
import { withRouter } from "react-router";
import "../LoanApproval.css";
export class GridTemplateDesign extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <Row style={{ backgroundColor: this.props.Color }}>
        <Col span={this.props.span} style={{ textAlign: "center" }}>
          {this.props.template}
        </Col>
      </Row>
    );
  }
}

export default withRouter(GridTemplateDesign);
