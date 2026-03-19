import React, { useState } from "react";
import "../../../LoanApproval/Nominee/IndexNominee.jsx";
const NomineeList = (props) => {
  const [nomineeType] = useState(props.type)

  const selectNominee = (name) => {
   
    props.input.onChange({
      type: "string",
      value: name,
      valueInfo: {},
    });
  };

  return (
    <div className="nominees">
      {nomineeType.map((data) => {
        return (
          <div
            key={data.id}
            id={props.input.value?props.input.value.value.toLowerCase() === data.name.toLowerCase() ? "Success_bg" : "":""}
            className="nominee_list"
            style={{cursor:"pointer"}}
            onClick={() => {
              selectNominee(data.name);
            }}
          >
            {data.name}
          </div>
        );
      })}
    </div>
  );
};

export default NomineeList;
