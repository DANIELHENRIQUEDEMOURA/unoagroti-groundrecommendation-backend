import { Sample } from "./Sample.js";
import { User } from "./User.js";
import { Farm } from "./Farm.js";

setTimeout(async() => {
    const forceRecreate = process.argv.includes('--recreate-database')
    await Sample.sync({force: forceRecreate});
    await User.sync({force: forceRecreate});
    await Farm.sync({force: forceRecreate});
}, 5_000);