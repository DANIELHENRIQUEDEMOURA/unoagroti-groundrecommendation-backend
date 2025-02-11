import { laboratoryReportServices } from '../services/laboratoryReport.js';

const create = async (req, res) => {
    try {
        const response = await laboratoryReportServices.create(req.body);
        if (response.success) {
            return res.status(201).send(response);
        } else {
            return res.status(400).send(response);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send('Internal server error');
    }
};

const get = async (req, res) => {
    try {
        const response = await laboratoryReportServices.get({ id: req.params.id });
        if (response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(404).send(response);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send('Internal server error');
    }
};

const getAll = async (req, res) => {
    try {
        const response = await laboratoryReportServices.getAll();
        if (response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(404).send(response);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send('Internal server error');
    }
};

const update = async (req, res) => {
    try {
        const response = await laboratoryReportServices.update(req.params.id, req.body);
        if (response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(404).send(response);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send('Internal server error');
    }
};

const remove = async (req, res) => {
    try {
        const response = await laboratoryReportServices.remove(req.params.id);
        if (response.success) {
            return res.status(200).send(response);
        } else {
            return res.status(404).send(response);
        }
    } catch (error) {
        console.log(error);
        return res.status(500).send('Internal server error');
    }
};

export { create, get, getAll, update, remove };
export const LaboratoryReportController = { create, get, getAll, update, remove };