// =========================================
// src/components/settings/NotificationSection.tsx
// =========================================

const NotificationSection = () => {

  return (

    <div
      className="
        bg-white
        dark:bg-[#0F172A]
        rounded-2xl
        border
        border-slate-200
        dark:border-slate-800
        p-6
      "
    >

      <h2
        className="
          text-xl
          font-semibold
          mb-6
        "
      >
        Notifications
      </h2>

      <div className="space-y-4">

        {[
          "Email Notifications",
          "Lead Updates",
          "Activity Alerts",
        ].map((item) => (

          <div
            key={item}
            className="
              flex
              items-center
              justify-between
            "
          >

            <p>{item}</p>

            <input
              type="checkbox"
              defaultChecked
            />

          </div>

        ))}

      </div>

    </div>

  );

};

export default NotificationSection;