const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";


//this is api call for upload resume from here call goes to backend.....,,
export const uploadResume = async (file) => {
    const formData = new FormData();
    formData.append("resume", file);

    const response = await fetch(`${API_BASE_URL}/api/resume/upload`, {
        method: "POST",
        body: formData
    });

    return response.json();
};
//this is for get resume means like all resume
export const getResumes = async () => {
    const response = await fetch(`${API_BASE_URL}/api/resume`);
    return response.json();
};
// this is for particular resume
export const getResumeById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/resume/${id}`);
    return response.json();
};
//this is for delete
export const deleteResume = async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/resume/${id}`, {
        method: "DELETE"
    });
    return response.json();
};
//this is for sending to ai to respond
export const analyzeResume = async (mode, resumeId) => {
    const response = await fetch(`${API_BASE_URL}/api/analyze/${mode}/${resumeId}`, {
        method: "POST"
    });
    return response.json();
};