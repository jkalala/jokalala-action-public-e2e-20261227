# Public consumer acceptance test for Jokalala CLI Scan

Disposable synthetic test repository created with owner authorization. No production source, customer data, secrets or API keys. **Do not run or deploy the deliberately vulnerable fixtures.** They exist solely for static scanning.

Marketplace: https://github.com/marketplace/actions/jokalala-cli-scan

Workflow exercises the published action @v1: clean and vulnerable source, Linux/Windows/macOS, offline mode, expected failure on empty scan, documented allow-empty and path handling, test classification, strict blocking gate, SARIF artifacts and Code Scanning ingestion. The strict-gate job is intentionally expected to fail; known defect cases are asserted against the documented behavior so failures are visible. The workflow uses standard GitHub-hosted runners only and makes no billing changes.

This is an independent-consumer test methodology performed under the owner's authorized account, not a third-party certification.
