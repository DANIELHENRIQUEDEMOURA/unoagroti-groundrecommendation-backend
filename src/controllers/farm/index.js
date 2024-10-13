import { farmServices } from '../../services/farm/index.js';
import { User } from '../../models/User.js';

const create = async (req, res)  => {
    try {
        const userEmail = req.user.email
        const user = await User.findOne({
            where: {
                email: userEmail,
            }
        });
        const userId = user.id
        const response =  await farmServices.create({...req.body, userId})
        if(response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(400).send(response);
        }
    } catch (error) {
        console.log(error)
        return res.status(500).send('Internal server error');
    }
}

const get = async (req, res)  => {
    try {
        const response =  await farmServices.get({id: req.params.id})
        if(response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(400).send(response);
        }
    } catch (error) {
        console.log(error)
        return res.status(500).send('Internal server error');
    }
}

const getAll = async (req, res)  => {
    try {
        const response = await farmServices.getAll({})
        if(response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(400).send(response);
        }
    } catch (error) {
        console.log(error)
        return res.status(500).send('Internal server error');
    }
}

const update = async (req, res) => {
    try {
        const response = await farmServices.update({ ...req.body, id: req.params.id });
        if (response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(400).send(response);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send('Internal server error');
    }
};

const remove = async (req, res) => {
    try {
        const response = await farmServices.remove({ id: req.params.id });
        if (response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(400).send(response);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send('Internal server error');
    }
};

export { create, get, getAll, update, remove };
export const FarmController = { create, get, getAll, update, remove };
