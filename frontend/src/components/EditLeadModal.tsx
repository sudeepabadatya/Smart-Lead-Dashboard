import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
interface Props {
  lead: any;
  fetchLeads: () => void;
}

const EditLeadModal = ({
  lead,
  fetchLeads,
}: Props) => {

  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: lead.name,
    email: lead.email,
    status: lead.status,
    source: lead.source,
  });

  // UPDATE LEAD

  const handleUpdate = async () => {

    try {

      await api.put(
        `/leads/${lead._id}`,
        formData
      );

      fetchLeads();
toast.success(
    "Lead updated successfully"
  );

      setOpen(false);

      toast.error(
    "Failed to update lead"
  );

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <>

      {/* EDIT BUTTON */}

      <button
        onClick={() => setOpen(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded-xl mr-2"
      >
        Edit
      </button>

      {/* MODAL */}

      {
        open && (

          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white w-full max-w-lg p-8 rounded-3xl">

              <h2 className="text-3xl font-bold mb-6">
                Edit Lead
              </h2>

              <div className="space-y-4">

                {/* NAME */}

                <input
                  type="text"
                  value={formData.name}
                  className="w-full border p-3 rounded-xl"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                />

                {/* EMAIL */}

                <input
                  type="email"
                  value={formData.email}
                  className="w-full border p-3 rounded-xl"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                />

                {/* STATUS */}

                <select
                  value={formData.status}
                  className="w-full border p-3 rounded-xl"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value,
                    })
                  }
                >

                  <option>New</option>
                  <option>Contacted</option>
                  <option>Qualified</option>
                  <option>Lost</option>

                </select>

                {/* SOURCE */}

                <select
                  value={formData.source}
                  className="w-full border p-3 rounded-xl"
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      source: e.target.value,
                    })
                  }
                >

                  <option>Website</option>
                  <option>Instagram</option>
                  <option>Referral</option>

                </select>

              </div>

              {/* BUTTONS */}

              <div className="flex justify-end gap-4 mt-6">

                <button
                  onClick={() => setOpen(false)}
                  className="bg-gray-300 px-5 py-3 rounded-xl"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdate}
                  className="bg-black text-white px-5 py-3 rounded-xl"
                >
                  Update
                </button>

              </div>

            </div>

          </div>

        )
      }

    </>

  );
};

export default EditLeadModal;