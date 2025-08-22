import React from "react";

function CardList({ id, skills }) {
  return (
      <div className="flex flex-wrap gap-5">
        {skills.map((card) => (
          <div
            key={id + card.id}
            className="w-40 h-15 bg-white shadow-md rounded-xl flex  items-center justify-center hover:shadow-xl transition"
          >
            {card.icon}
            <h3 className="ml-1 mt-3 text-lg font-semibold">{card.title}</h3>
          </div>
        ))}
      </div>
  );
}

export default CardList;
