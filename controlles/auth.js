const Auth = require("../models/auth.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await Auth.findOne({ email });

    if (user) {
      return res
        .status(500)
        .json({ mesagge: "Bu email adresi artiq movcuddur" });
    }
    if (password.length < 6) {
      return res
        .status(500)
        .json({ mesagge: "Parolunuz 6 xarakterden qisa olmamalidir" });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const newUser = await Auth.create({
      username,
      email,
      password: passwordHash,
    });

    const userTocken = jwt.sign({ id: newUser.id }, process.env.SECRET_TOCKEN, {
      expiresIn: "1h",
    });
    res.status(201).json({
      status: "OK",
      newUser,
      userTocken,
    });
  } catch (error) {
    return res.status(500).json({ mesagge: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Auth.findOne({ email });
    if (!user) {
      return res.status(500).json({ mesagge: "bele bir istifadeci tapilmadi" });
    }
    const comparePassword = await bcrypt.compare(password,user.password)
    if(!comparePassword){
      return res.status(500).json({ mesagge: "Sifreniz sehvdir" });
    }
    const token = jwt.sign({id:user.id},process.env.SECRET_TOCKEN, {expiresIn:'1h'})
     res.status(201).json({
      status: "OK",
      user,
      token,
    });
  } catch (error) {
      return res.status(500).json({ mesagge: error.message });

  }
};

module.exports = {register,login}
