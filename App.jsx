import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [skills, setSkills] = useState("");
  const [output, setOutput] = useState("");


  const generateLetter = () => {
    const letter = `

Dear Hiring Manager at ${company},

I am writing to express my interest in the ${role} position at your company.

My name is ${name}, and I possess strong skills in ${skills}. I am passionate about learning new technologies and solving real-world problems. I am confident that my technical knowledge, dedication, and teamwork abilities will allow me to contribute effectively to your organization.

I would appreciate the opportunity to discuss how my skills and enthusiasm align with your team's goals.

Thank you for your time and consideration.

Sincerely,

${name}
`;

    setOutput(letter);
  };
  const copyLetter = () => {
    navigator.clipboard.writeText(output);
    alert("Cover Letter Copied!");
  };

  return (
    <div className="container">
      <h1>AI Cover Letter Generator</h1>

      <input
        type="text"
        placeholder="Candidate Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Job Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        type="text"
        placeholder="Target Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        type="text"
        placeholder="Key Skills"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />

      <button onClick={generateLetter}>
        Generate Cover Letter
      </button>

      {output && (
        <>
          <h2>Generated Cover Letter</h2>

          <textarea value={output} readOnly rows="12"></textarea>

          <button onClick={copyLetter}>Copy to Clipboard</button>
        </>
      )}
    </div>
  );
}

export default App;