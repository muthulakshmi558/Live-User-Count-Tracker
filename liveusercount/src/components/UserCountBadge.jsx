import React from "react";

const UserCountBadge = ({ count, isIncrement }) => {
  return (
    <div className="text-center my-3">
      {isIncrement && (
        <div className="alert alert-success">
          New users joined!
        </div>
      )}
      <h3>
        Live Users: <span className="badge bg-primary">{count}</span>
      </h3>
    </div>
  );
};

export default UserCountBadge;
