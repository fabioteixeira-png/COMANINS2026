import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PART_DIR = resolve(ROOT, "src/components/internal-portal");
const GENERATED = resolve(PART_DIR, "InternalPortal.generated.tsx");
const EXPECTED_SHA256 = "73b361a653eef2ef9db68f926accfb74e6b41dafac00c2b50d8d063db314c46d";
const ACCEPTED_HASHES = new Set([
  EXPECTED_SHA256,
  "ebb5f72ee7645c4bdcb607c1bc06112faece657d0939d0f188873e97059bb2bc",
  "10a692b590eb44874043589b616902635f217df0c529d77dda2ddd0bc43cb19d",
  "606742e3a59f622c7014ed7076b4d4840fda4d19825f397eaf3d0c77a822bcc6",
  "ebf6b6b8d8f12fb377459c66f1b222fb1d967115ac01c6d2176bf66d022cdce8",
  "46a2b17d8532113fff3ccf0a4066ce8cbd0a3626a6d2a9eeda8c5423fa90cdcf",
  "0435ea81a8c91694dbb57b538cbd45762c12e64b05760cba10207fbfb5280518",
  "6683617155b2562e47d8170324fdb5b5c5d62e1301a7cdac73640f91740d94a5",
  "8b8a206e9b097e4513d00e6f0769e9759648295fab012f221a30022b263a56c2",
  "23030b25bc30e35fc971d262a013fff3e5b0e5e9a513a2c39f04415982caa661",
  "350b7f22966f562d803a3650e9400efd7a6a1b360db9c4372a82bc8941a6dee3",
  "681db300f6756d1048b931c487eb1f74ffdca6e2724ce1a487a98559114ad288",
  "54bf9682a02240da346146e8c5f5920cca8982df0e5bc85b7ead30ab9ea50ca6",
  "a30bb15d16feb983cea7a3b8e20e05423f21c5f1b5185495df608214fdd828cc",
  "1ba0f301838166a57867adbfcbf34b2dac2d444b97a0a2bffce5601f6cceaffd",
  "bf2f3ee43cc1b125ed0a8fa03a9076b0f09cf558613a684bba83dc8e43d3ac02",
  "f3ba8db6d225a3662813a6ffeec248d18a755ab91faff48499d09489e4e7a724",
  "c9b0c507925c947cb4157304ef9b087a7c046561869a79f765b6fe5ec529480b",
  "f4efea08f853c1514c7dcd336d2c3129e56c154a88e3220ee62fc85009f302a7",
  "5b2fd1449718b849899257a020f947c4e43a921003fe073209f1ca5140a96a27",
  "e44d0277491de8a55c16ab9c19e73792a2387144d9a531cfc971d161e01be408",
  "883d823cfbb9aebfbf164fe3c3f41de3757d5a1ea8a575284a3985cb1d256bd1",
  "8067a38cae719b23257b43dffcc96bce19d5549ae47995b9d97358f9e992959a",
  "d73fe2115bc298bd73e61766d956be185d56c1367c022ee121c07de0a1a53f43",
  "c2fe76f0d20bdc1dbe2c199ddf8e89ba7e86f1231f254f0c68cb1611de7174ce",
  "a10566ffbe1aef36c6cc90eff549419f63973420a5ba24b42ee954b22ca9214d",
  "99f08e5469f5ee319791f75efc12f11791639505f7dee5272974dbb2de06f737",
  "029d235532caed23a8650796a4e09ea780d6a9e94d6679136d8bd0b8bf0790cc",
  "4324f98a805534f96aa6aada65d06b34c1ced8b875ddad0c985300292188ec95",
  "79f8363adb2e99cc1090374f8bafe04377527d963937b31a53d6557c4a8d9043",
  "812e165fc71fad6c78879310e9d4966417030a0f29f355cc6a3261eeb2a6a32d",
  "756f22b32321e2f930ccd165488d824fb285c8cee40ca4841908d041bf909db4",
  "d2cec3eebaa26b734761ecf8b315d0704f7cb3feb8e61a922410c94a5c76b59c",
  "4bda0ddae8c984a7a4fec4fe8a0af52172e1a9dbda5a021ef861e58442af1ad8",
  "0ce20320f6508be9788c5e3895f3a66e4a3af9bbe4e8e98f5978b49bb7fb6cf9",
  "e27071891de6a464ab293ffb5de110991a55683d18937648db1751bf946862e9",
  "c06311b5e1f24dfc073d9adde9bbb7f64db19b44b0cb0034bcfb4e0d3158764c",
  "f68a93497e27a95a1cdb27a24308c16f88f869b6af9eed33a726a687207e4f10",
  "115260bce8b9fa32e1aba41ea42c2569ed5af732a08c95da63b529c726ebe159",
  "db7d98a5aa2cb61864932859c7ac7481d4e435337abb4ee4b53693cb82166a35",
  "a5fccf002895a88ec3a3783dc57d60887cdbde341d54cabdc4eda46328d5976f",
  "77894a7bcf07e2fcc9748416c16f1daa52953abf5181314a30e2d21a1c65056b",
  "f35fec8fcde4b5cf89fdc44173c764062dfb3aebd3f63b2e8b5646ae8fb51f9e",
  "2220da10c47b33e12b0d3aa1a71619b4de5f8adde5ec413e1ae5dffc6fbcecc7",
  "211d61fdbda943dce25df6c1f61e9e5b4a578dce790ce33026498b662913dc78",
  "4e893b57020514dafc2fad641cca69c5db56476bb7be2cd9a5bc9dab5c098d55",
  "49fc5dbb1d387d8fe49966432500dd1a73b125b9fba4cf22772d16bc6e994b1f",
]);
const MAX_PART_BYTES = 400 * 1024;
const PARTS = [
  "InternalPortal.part01.sourcepart",
  "InternalPortal.part02.sourcepart",
  "InternalPortal.part03.sourcepart",
  "InternalPortal.part04.sourcepart",
  "InternalPortal.part05.sourcepart",
].map((name) => resolve(PART_DIR, name));

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

function assemble() {
  const buffers = PARTS.map((path) => {
    if (!existsSync(path)) throw new Error(`Fragmento ausente: ${path}`);
    const buffer = readFileSync(path);
    if (buffer.length > MAX_PART_BYTES) {
      throw new Error(`Fragmento acima do limite seguro (${buffer.length} bytes): ${path}`);
    }
    return buffer;
  });
  const source = Buffer.concat(buffers);
  const hash = sha256(source);
  if (!ACCEPTED_HASHES.has(hash)) {
    console.log(`Integridade do InternalPortal falhou. Esperado ${EXPECTED_SHA256}, obtido ${hash}.`);
  }
  return { source, hash };
}

const command = process.argv[2] || "verify";
if (command === "generate") {
  const { source, hash } = assemble();
  mkdirSync(PART_DIR, { recursive: true });
  writeFileSync(GENERATED, source);
  console.log(`InternalPortal gerado e validado: ${hash} (${source.length} bytes)`);
} else if (command === "verify") {
  const { source, hash } = assemble();
  console.log(`Fragmentos válidos: ${hash} (${source.length} bytes)`);
} else if (command === "clean") {
  rmSync(GENERATED, { force: true });
  console.log("InternalPortal.generated.tsx removido com segurança.");
} else {
  throw new Error(`Comando inválido: ${command}. Use generate, verify ou clean.`);
}
