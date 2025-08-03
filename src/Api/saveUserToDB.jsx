import axios from 'axios';

const saveUserToDB = async (userData) => {
  try {
    const res = await axios.post('https://athletichub-server.vercel.app/users', userData);
    console.log(' User saved to DB:', res.data);
  } catch (err) {
    console.error('Failed to save user to DB:', err);
  }
};

export default saveUserToDB;
