import * as core from "@actions/core";
import * as exec from "@actions/exec";

async function run() {
  const bucketName = core.getInput("bucket-name");
  const region = core.getInput("region");
  const source = core.getInput("source");

  core.notice("Starting S3 deployment...");

  //   try {
  //     await exec.exec(
  //       "aws",
  //       ["s3", "sync", source, `s3://${bucketName}/`],
  //       "--region",
  //       region,
  //     );
  //   } catch (error) {
  //     core.setFailed(error.message);
  //   }
}

run();
