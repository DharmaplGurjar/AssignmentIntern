// import React, { useState, useEffect } from 'react';

// const EditableSection = ({ section }) => {
//   const [content, setContent] = useState('');
//   const [editing, setEditing] = useState(false);
//   const [newContent, setNewContent] = useState('');

//   // Backend से content fetch करना
//   useEffect(() => {
//     fetch(`http://127.0.0.1:5000/get-section?section=${section}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setContent(data.content);
//         setNewContent(data.content);
//       })
//       .catch((err) => console.error('Error fetching section:', err));
//   }, [section]);

//   // Backend को updated content भेजना
//   const handleSave = () => {
//     fetch('http://127.0.0.1:5000/update-section', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ section, content: newContent }),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         console.log('Update response:', data);
//         setContent(newContent);
//         setEditing(false);
//       })
//       .catch((err) => console.error('Error updating section:', err));
//   };

//   return (
//     <div className="p-4 bg-white shadow-md rounded-lg my-4">
//       {editing ? (
//         <>
//           <textarea
//             className="w-full p-2 border rounded"
//             rows="4"
//             value={newContent}
//             onChange={(e) => setNewContent(e.target.value)}
//           />
//           <div className="mt-2 flex gap-2">
//             <button
//               onClick={handleSave}
//               className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
//             >
//               Save
//             </button>
//             <button
//               onClick={() => setEditing(false)}
//               className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
//             >
//               Cancel
//             </button>
//           </div>
//         </>
//       ) : (
//         <>
//           <p className="text-lg">{content}</p>
//           <button
//             onClick={() => setEditing(true)}
//             className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//           >
//             Edit
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default EditableSection;
// import React, { useState, useEffect } from 'react';

// const EditableSection = ({ section, initialContent = "Edit this content..." }) => {
//   const [content, setContent] = useState(initialContent);
//   const [editing, setEditing] = useState(false);
//   const [newContent, setNewContent] = useState(initialContent);

//   // अगर backend पर get-section API है तो content load करो
//   useEffect(() => {
//     fetch(`http://127.0.0.1:5000/get-section?section=${section}`)
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error("Failed to fetch section content");
//         }
//         return res.json();
//       })
//       .then((data) => {
//         if (data && data.content) {
//           setContent(data.content);
//           setNewContent(data.content);
//         }
//       })
//       .catch((err) => {
//         console.error("Error fetching section:", err);
//       });
//   }, [section]);

//   // Content save करना
//   const handleSave = () => {
//     fetch("http://127.0.0.1:5000/update-section", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         component: section,
//         field: "text",
//         value: newContent,
//       }),
//     })
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error("Failed to update section");
//         }
//         return res.json();
//       })
//       .then((data) => {
//         console.log("Update response:", data);
//         setContent(newContent);
//         setEditing(false);
//       })
//       .catch((err) => {
//         console.error("Error updating section:", err);
//       });
//   };

//   return (
//     <div className="editable-section">
//       {editing ? (
//         <>
//           <textarea
//             className="editable-section__textarea"
//             rows="4"
//             value={newContent}
//             onChange={(e) => setNewContent(e.target.value)}
//           />
//           <div className="editable-section__actions">
//             <button onClick={handleSave} className="btn btn--save">Save</button>
//             <button onClick={() => setEditing(false)} className="btn btn--cancel">Cancel</button>
//           </div>
//         </>
//       ) : (
//         <>
//           <p className="editable-section__content">{content}</p>
//           <button onClick={() => setEditing(true)} className="btn btn--edit">Edit</button>
//         </>
//       )}
//     </div>
//   );
// };

// export default EditableSection;

import React, { useState, useEffect } from 'react';

const EditableSection = ({ section }) => {
  const [content, setContent] = useState('');
  const [editing, setEditing] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Fetch content from backend
  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5000/get-section?section=${section}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.content) {
          setContent(data.content);
          setNewContent(data.content);
        } else {
          setMessage('Error: Section not found');
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching section:', err);
        setMessage('Error loading section');
        setLoading(false);
      });
  }, [section]);

  // Save updated content to backend
  const handleSave = () => {
    setSaving(true);
    setMessage('');
    fetch('http://127.0.0.1:5000/update-section', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ section, content: newContent }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setContent(newContent);
          setEditing(false);
          setMessage('Saved successfully!');
        } else {
          setMessage('Failed to save changes.');
        }
        setSaving(false);
      })
      .catch((err) => {
        console.error('Error updating section:', err);
        setMessage('Error updating section');
        setSaving(false);
      });
  };

  if (loading) {
    return (
      <div className="p-4 bg-white shadow-md rounded-lg my-4">
        <p className="text-gray-600">Loading section...</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white shadow-md rounded-lg my-4">
      {editing ? (
        <>
          <textarea
            className="w-full p-2 border rounded"
            rows="4"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
          />
          <div className="mt-2 flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className={`px-4 py-2 rounded text-white ${
                saving ? 'bg-gray-400' : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={() => setEditing(false)}
              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-lg whitespace-pre-wrap">{content}</p>
          <button
            onClick={() => setEditing(true)}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Edit
          </button>
        </>
      )}
      {message && <p className="mt-2 text-sm text-gray-700">{message}</p>}
    </div>
  );
};

export default EditableSection;
