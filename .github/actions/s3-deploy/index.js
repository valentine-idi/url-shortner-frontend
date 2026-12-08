import * as core from "@actions/core";
import * as exec from "@actions/exec";

async function run() {
  const bucketName = core.getInput("bucket-name");
  const region = core.getInput("region");
  const source = core.getInput("source");

  core.notice("Starting S3 deployment...");

  try {
    await exec.exec(
      "aws",
      ["s3", "sync", source, `s3://${bucketName}/`],
      "--region",
      region,
    );

    const websiteUrl = `http://${bucketName}.s3-website-${region}.amazonaws.com`;
    core.notice(`Deployment completed successfully!`);
    core.notice(`Website URL: ${websiteUrl}`);
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();
