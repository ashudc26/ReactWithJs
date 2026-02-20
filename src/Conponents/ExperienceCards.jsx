import { motion } from "framer-motion";

const ExperienceCards = ({ card }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative pl-10 border-l-2 border-red-200"
    >
      {/* Timeline dot */}
      <div className="absolute -left-3 top-5 w-6 h-6 bg-red-600 rounded-full"></div>

      <div className="bg-white shadow-lg p-6 rounded-xl mb-10 hover:shadow-2xl transition">
        <div className="flex items-center gap-4">
          <img src={card.img} className="w-12 h-12" alt="" />
          <div>
            <h2 className="font-semibold text-lg">{card.companyName}</h2>
            <p className="text-gray-500">{card.jobType}</p>
          </div>
        </div>

        <h3 className="mt-3 font-semibold text-red-600">{card.role}</h3>

        <p className="text-sm text-gray-500">
          {card.period} · {card.periodDuration}
        </p>
        <p className="text-gray-600">{card.location}</p>

        {/* Description (Add this in your data) */}
        <ul className="mt-4 space-y-2 text-gray-700 list-disc ml-5">
          {card.description?.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>

        {/* Skills */}
        <div className="flex flex-wrap gap-4 mt-4">
          {card.skills.map((skill, index) => {
            const Icon = skill.symbol;
            return (
              <span
                key={index}
                className="flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1 rounded-full"
              >
                <Icon />
                {skill.name}
              </span>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default ExperienceCards;