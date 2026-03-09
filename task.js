//Use template below to get started

require('dotenv').config();

const apiFetch = async () => {
  try {
    const response = await fetch(`${process.env.BASE_URL}/posts`);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const data = await response.json();
    console.log("First Post Title:", data[0]?.title);
  } catch (error){
  console.log("Error fetching data:", error.message);
}
}

apiFetch();