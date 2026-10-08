// Simple test suite that hits http://localhost:3000/api/agent-runs
async function runTests() {
  console.log("=== Running POST /api/agent-runs Test Suite ===");
  const baseUrl = "http://localhost:3000";

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✓ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ✗ FAIL: ${message}`);
      failed++;
    }
  }

  // Helper fetch function
  async function sendPost(token, body) {
    const headers = { "Content-Type": "application/json" };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${baseUrl}/api/agent-runs`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));
    return { status: res.status, data };
  }

  try {
    // Test 1: Missing Authorization Header -> 401
    const t1 = await sendPost(null, { input_sources: ["test"], output_summary: "test" });
    assert(t1.status === 401, "Rejects request without Authorization header (401)");

    // Test 2: Invalid Bearer Token -> 401
    const t2 = await sendPost("invalid_fake_token_12345", {
      input_sources: ["test"],
      output_summary: "test",
    });
    assert(t2.status === 401, "Rejects request with invalid Bearer token (401)");

    // Test 3: Valid Token but Invalid Payload (missing output_summary) -> 422
    const t3 = await sendPost("vsi_nolan_live_token_77a91c8e", {
      input_sources: ["USPTO TSDR"],
    });
    assert(t3.status === 422, "Validates body schema and rejects invalid payload with 422");

    // Test 4: Valid Token + Valid Payload -> 201 Created
    const t4 = await sendPost("vsi_nolan_live_token_77a91c8e", {
      input_sources: ["Delaware Bankruptcy Docket 20-11234"],
      output_summary: "Parsed Exhibit B asset schedule and verified Class 25 trademark title.",
      model: "claude-3-5-sonnet-20241022",
      promptVersion: "docket-extractor-v2.1",
      approval_required: true,
      affected_records: [
        {
          type: "brand",
          id: "10000000-0000-0000-0000-000000000001",
          label: "Ralph & Russo",
        },
      ],
      duration_ms: 1200,
      tokens_prompt: 3200,
      tokens_completion: 450,
      cost_usd: 0.016,
    });
    assert(t4.status === 201 && t4.data.success === true, "Creates agent run with valid token & returns 201");
    assert(t4.data.run.agentId === "nolan", "Correctly associates run with Nolan agent");

    console.log(`\nResults: ${passed} passed, ${failed} failed.`);
    if (failed > 0) {
      process.exit(1);
    }
  } catch (err) {
    console.error("Test execution error:", err);
    process.exit(1);
  }
}

runTests();
