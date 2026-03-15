const userModel = require("../models/users");
let bcrypt = require('bcrypt')
let jwt = require('jsonwebtoken')
let fs = require('fs')
let path = require('path')

const privateKey = fs.readFileSync(path.join(__dirname, '..', 'keys', 'private_key.pem'), 'utf8');

module.exports = {
    CreateAnUser: async function (username, password, email, role, fullName, avatarUrl, status, loginCount) {
        let newItem = await userModel.create({
            username: username,
            password: password,
            email: email,
            fullName: fullName,
            avatarUrl: avatarUrl,
            status: status,
            role: role,
            loginCount: loginCount
        });
        return newItem;
    },
    GetAllUser: async function () {
        return await userModel.findAll({ where: { isDeleted: false } })
    },
    GetUserById: async function (id) {
        try {
            return await userModel.findOne({
                where: {
                    isDeleted: false,
                    id: id
                }
            })
        } catch (error) {
            return false;
        }
    },
    QueryLogin: async function (username, password) {
        if (!username || !password) {
            return false;
        }
        let user = await userModel.findOne({
            where: {
                username: username,
                isDeleted: false
            }
        })
        if (user) {
            if (bcrypt.compareSync(password, user.password)) {
                return jwt.sign({
                    id: user.id
                }, privateKey, {
                    algorithm: 'RS256',
                    expiresIn: '1d'
                })
            } else {
                return false;
            }
        } else {
            return false;
        }
    },
    ChangePassword: async function (userId, oldPassword, newPassword) {
        try {
            let user = await userModel.findOne({ where: { id: userId, isDeleted: false } });
            if (!user) {
                return { success: false, message: "user khong ton tai" };
            }
            if (!bcrypt.compareSync(oldPassword, user.password)) {
                return { success: false, message: "mat khau cu khong dung" };
            }
            // Update password
            user.password = newPassword;
            await user.save();
            return { success: true, message: "doi mat khau thanh cong" };
        } catch (error) {
            return { success: false, message: error.message };
        }
    }
}