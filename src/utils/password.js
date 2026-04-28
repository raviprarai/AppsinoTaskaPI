import bcrypt from "bcrypt";
import 'dotenv/config';

export const generatePassword = async (pass) => {
    try {
      const saltRounds = parseInt(process.env.SALT_ROUND);
      const salt = bcrypt.genSaltSync(saltRounds);
      const genPass = bcrypt.hashSync(pass, salt);
      return genPass;
    } catch (error) {
      console.log(error);
      return null;
    }
  };
  
export const comparePassword = async (plainTextPassword, hashedPassword) => {
    try {
      let password =  await bcrypt.compare(plainTextPassword, hashedPassword);
      return password
    } catch (error) {
      console.log(error);
      return false;
    }
};