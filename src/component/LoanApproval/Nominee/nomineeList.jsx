import React, { useState } from "react";
import "./indexNominee.css";
const NomineeList = (props) => {
  const [nomineeType] = useState([
    {
      id: 1,
      name: "Husband",
    },
    {
      id: 2,
      name: "Wife",
    },
    {
      id: 3,
      name: "Father",
    },
    {
      id: 4,
      name: "Mother",
    },
    {
      id: 5,
      name: "Son",
    },
    {
      id: 6,
      name: "Daughter",
    },
    {
      id: 7,
      name: "Brother",
    },
    {
      id: 8,
      name: "Sister",
    },
  ]);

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
