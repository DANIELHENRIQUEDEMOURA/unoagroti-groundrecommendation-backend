import { SampleService } from "../../services/sample/index.js";

const sampleController = async (req, res)  => {
    try {
        const response =  await SampleService.sample(req.body)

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

export {sampleController}
export const SampleController = {sampleController}