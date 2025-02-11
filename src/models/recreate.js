import { Sample } from "./Sample.js";
import { User } from "./User.js";
import { Farm } from "./Farm.js";
import { Plot } from "./Plot.js";
import { AgriculturalYear } from "./AgriculturalYear.js";
import { Grid } from "./Grid.js";

const forceRecreate = process.argv.includes('--recreate-database')
await Sample.sync({force: forceRecreate});
await User.sync({force: forceRecreate});
await Farm.sync({force: forceRecreate});
await Plot.sync({force: forceRecreate});
await AgriculturalYear.sync({force: forceRecreate});
await Grid.sync({force: forceRecreate});
