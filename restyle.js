const fs = require("fs");
function edit(file, changes) {
  let s = fs.readFileSync(file, "utf8");
  for (const [find, put] of changes) s = s.replace(find, put);
  fs.writeFileSync(file, s);
  console.log("Done: " + file);
}
const navy = [[/orange-[56]00/g, "[#002255]"]];
edit("app/page.js", [[/<header[\s\S]*?<\/header>/, ""], [/<footer[\s\S]*?<\/footer>/, ""], ...navy]);
edit("app/enquiry/page.js", navy);
edit("app/contact/page.js", navy);
let admin = [...navy];
if (!fs.readFileSync("app/admin/page.js", "utf8").includes('name="brands"'))
  admin.push([/(placeholder="New product" className=\{box\} \/>)/, '$1\n<input name="brands" placeholder="Brands" className={box} />']);
edit("app/admin/page.js", admin);
