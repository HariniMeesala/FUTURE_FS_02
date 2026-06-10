import React from "react";

const LeadCard = ({ lead }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-lg">
          {lead.name}
        </h3>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold
          ${
            lead.status === "New"
              ? "bg-blue-100 text-blue-600"
              : lead.status === "Qualified"
              ? "bg-green-100 text-green-600"
              : "bg-yellow-100 text-yellow-600"
          }`}
        >
          {lead.status}
        </span>
      </div>

      <div className="mt-3 space-y-1 text-sm text-gray-600">
        <p>{lead.email}</p>
        <p>{lead.phone}</p>
        <p>{lead.company}</p>
      </div>
    </div>
  );
};

export default LeadCard;