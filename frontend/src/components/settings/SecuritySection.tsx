// =========================================
// src/components/settings/SecuritySection.tsx
// =========================================

interface Props {

  currentPassword: string;

  setCurrentPassword:
    (value: string) => void;

  newPassword: string;

  setNewPassword:
    (value: string) => void;

  handlePasswordChange:
    () => void;

}

const SecuritySection = ({
  currentPassword,
  setCurrentPassword,
  newPassword,
  setNewPassword,
  handlePasswordChange,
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
        Security
      </h2>

      <div className="space-y-4">

        <input
          type="password"
          value={currentPassword}
          onChange={(e) =>
            setCurrentPassword(
              e.target.value
            )
          }
          placeholder="Current Password"
          className="
            w-full
            h-[50px]
            px-4
            rounded-xl
            border
          "
        />

        <input
          type="password"
          value={newPassword}
          onChange={(e) =>
            setNewPassword(
              e.target.value
            )
          }
          placeholder="New Password"
          className="
            w-full
            h-[50px]
            px-4
            rounded-xl
            border
          "
        />

        <button
          onClick={
            handlePasswordChange
          }
          className="
            bg-indigo-600
            text-white
            px-5
            py-3
            rounded-xl
          "
        >
          Change Password
        </button>

      </div>

    </div>

  );

};

export default SecuritySection;