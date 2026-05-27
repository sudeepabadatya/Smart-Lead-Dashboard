// =========================================
// src/components/settings/ProfileSection.tsx
// =========================================

interface Props {

  name: string;

  setName: (
    value: string
  ) => void;

  email: string;

  role: string;

  handleSave: () => void;

}

const ProfileSection = ({
  name,
  setName,
  email,
  role,
  handleSave,
}: Props) => {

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
        Profile
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          placeholder="Name"
          className="
            w-full
            h-[50px]
            px-4
            rounded-xl
            border
          "
        />

        <input
          type="email"
          value={email}
          disabled
          className="
            w-full
            h-[50px]
            px-4
            rounded-xl
            border
          "
        />

        <div
          className="
            px-4
            py-3
            rounded-xl
            bg-indigo-50
            text-indigo-600
            w-fit
          "
        >
          {role}
        </div>

        <button
          onClick={handleSave}
          className="
            bg-black
            text-white
            px-5
            py-3
            rounded-xl
          "
        >
          Save
        </button>

      </div>

    </div>

  );

};

export default ProfileSection;