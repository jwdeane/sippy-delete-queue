import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "sippy-delete-queue",
		compatibilityDate: "2025-11-25",
		entrypoint: "src/index.ts",
		workersDev: false,
		observability: {
			enabled: true,
		},
		triggers: [
			triggers.queue({
				maxBatchSize: 10,
				maxBatchTimeout: 5,
				maxRetries: 5,
				name: "sippy-delete-queue",
			}),
		],
		env: {
			AWS_REGION: bindings.text("ap-southeast-2"),
			S3_BUCKET_NAME: bindings.text("s3-sippy-delete-queue"),
			BUCKET: bindings.r2({
				name: "r2-sippy-delete-queue",
			}),
		},
	},
});
