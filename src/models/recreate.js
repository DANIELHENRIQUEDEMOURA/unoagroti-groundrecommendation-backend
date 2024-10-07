import { Sample } from "./Sample.js";
import { User } from "./User.js";

setTimeout(async() => {
    const forceRecreate = process.argv.includes('--recreate-database')
    await Sample.sync({force: forceRecreate});
    await User.sync({force: forceRecreate});
}, 5_000);