import React, { useState, useRef } from "react";

const STEPS = [
  { id: "core", label: "I", title: "Core Proposition" },
  { id: "claims", label: "II", title: "Claim Decomposition" },
  { id: "tags", label: "III", title: "Epistemic Tagging" },
  { id: "grounding", label: "IV", title: "Grounding & Evidence" },
  { id: "falsification", label: "V", title: "Falsification" },
  { id: "structural", label: "VI", title: "Structural Causation" },
  { id: "constraints", label: "VII", title: "Constraints" },
  { id: "carrier", label: "VIII", title: "Carrier-Medium Screen" },
  { id: "output", label: "IX", title: "Export" },
];

const TAG_INFO = {
  E: { label: "Empirical", color: "#22c55e", desc: "Supported by measurable, replicable, independently verifiable evidence." },
  I: { label: "Interpretive", color: "#3b82f6", desc: "Well-supported by converging evidence but involving interpretive judgment." },
  CT: { label: "Contested Theoretical", color: "#f59e0b", desc: "Productive hypothesis from a serious scholarly tradition where substantive debate exists. May serve as scaffolding but NOT as a settled premise." },
  S: { label: "Speculative", color: "#ef4444", desc: "Acknowledged conjecture not yet amenable to empirical test. May NOT perform load-bearing work." },
};

/* ─── Shared Styles ─── */

const labelStyle = {
  display: "block",
  fontSize: 12,
  fontWeight: 600,
  color: "#94a3b8",
  marginBottom: 6,
  marginTop: 12,
  letterSpacing: "0.3px",
  textTransform: "uppercase",
  fontFamily: "'IBM Plex Mono', monospace",
};

const selectStyle = {
  width: "100%",
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "4px",
  padding: "8px 10px",
  color: "#e2e8f0",
  fontSize: "13px",
  fontFamily: "'IBM Plex Mono', monospace",
  outline: "none",
};

const removeBtnStyle = {
  background: "rgba(239,68,68,0.1)",
  border: "1px solid rgba(239,68,68,0.2)",
  color: "#ef4444",
  borderRadius: 4,
  width: 28,
  height: 28,
  cursor: "pointer",
  fontSize: 12,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const addBtnStyle = {
  padding: "8px 16px",
  borderRadius: "4px",
  border: "1px solid rgba(255,255,255,0.1)",
  background: "rgba(255,255,255,0.03)",
  color: "#94a3b8",
  fontSize: 13,
  fontWeight: 500,
  cursor: "pointer",
  fontFamily: "'IBM Plex Mono', monospace",
  transition: "all 0.15s",
};

/* ─── Reusable Components ─── */

function Warning({ children }) {
  return (
    <div style={{
      background: "rgba(239,68,68,0.08)",
      border: "1px solid rgba(239,68,68,0.25)",
      borderLeft: "3px solid #ef4444",
      padding: "12px 16px",
      borderRadius: "4px",
      fontSize: "13px",
      lineHeight: 1.6,
      color: "#fca5a5",
      marginTop: "10px",
    }}>
      <span style={{ fontWeight: 700, color: "#ef4444", marginRight: 6 }}>⚠ FAILURE PATTERN:</span>
      {children}
    </div>
  );
}

function Guidance({ children }) {
  return (
    <div style={{
      background: "rgba(59,130,246,0.06)",
      border: "1px solid rgba(59,130,246,0.2)",
      borderLeft: "3px solid #3b82f6",
      padding: "12px 16px",
      borderRadius: "4px",
      fontSize: "13px",
      lineHeight: 1.7,
      color: "#93c5fd",
      marginBottom: "16px",
    }}>
      {children}
    </div>
  );
}

function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{
        width: "100%",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "4px",
        padding: "12px 14px",
        color: "#e2e8f0",
        fontSize: "14px",
        lineHeight: 1.6,
        fontFamily: "'IBM Plex Mono', 'SF Mono', monospace",
        resize: "vertical",
        outline: "none",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
      }}
      onFocus={e => e.target.style.borderColor = "rgba(59,130,246,0.5)"}
      onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
    />
  );
}

function Input({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "4px",
        padding: "10px 14px",
        color: "#e2e8f0",
        fontSize: "14px",
        fontFamily: "'IBM Plex Mono', 'SF Mono', monospace",
        outline: "none",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
      }}
      onFocus={e => e.target.style.borderColor = "rgba(59,130,246,0.5)"}
      onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
    />
  );
}

function TagBadge({ tag, small }) {
  const info = TAG_INFO[tag];
  if (!info) return null;
  return (
    <span style={{
      display: "inline-block",
      background: `${info.color}18`,
      color: info.color,
      border: `1px solid ${info.color}40`,
      borderRadius: "3px",
      padding: small ? "1px 6px" : "2px 8px",
      fontSize: small ? "11px" : "12px",
      fontWeight: 600,
      fontFamily: "'IBM Plex Mono', monospace",
      letterSpacing: "0.5px",
    }}>
      {tag}
    </span>
  );
}

/* ─── Step Components ─── */

function StepCore({ data, setData }) {
  return (
    <div>
      <Guidance>
        <strong>What this is:</strong> State your proposition in 1–3 sentences. This is the claim, strategy, belief, or course of action you want to evaluate. It should be specific enough to be testable and concrete enough to decompose into discrete claims.
      </Guidance>
      <label style={labelStyle}>Proposition Statement</label>
      <TextArea
        value={data.proposition || ""}
        onChange={v => setData({ ...data, proposition: v })}
        placeholder="e.g., 'Implementing ranked-choice voting in U.S. congressional elections would reduce partisan polarization by restructuring the incentive gradient facing candidates, shifting optimal strategy from base mobilization toward median-voter convergence.'"
        rows={5}
      />
      <Warning>
        Vague propositions produce vague scores. "We should fix healthcare" is not evaluable. "Expanding Medicare to cover all primary care while maintaining private insurance for specialist services would reduce per-capita costs by shifting the incentive structure from treatment-volume to prevention" — that's evaluable.
      </Warning>
      <Warning>
        Propositions smuggling their conclusions into their premises will score 0 on C1. If your proposition <em>assumes</em> what it claims to prove, the engine will catch it.
      </Warning>
      <div style={{ marginTop: 20 }}>
        <label style={labelStyle}>Scope & Time Horizon (optional but recommended)</label>
        <TextArea
          value={data.scope || ""}
          onChange={v => setData({ ...data, scope: v })}
          placeholder="e.g., 'Complex democracies with market economies, 10–20 year horizon, assumes current constitutional framework.'"
          rows={2}
        />
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>
          The Decision Engine is calibrated for complex democracies with market economies and 10–50 year horizons. Specify if your proposition operates outside these bounds.
        </div>
      </div>
    </div>
  );
}

function StepClaims({ data, setData }) {
  const claims = data.claims || [{ text: "", role: "premise", dependsOn: "" }];
  const conclusion = data.conclusion || "";

  const addClaim = () => setData({ ...data, claims: [...claims, { text: "", role: "premise", dependsOn: "" }] });
  const updateClaim = (i, field, val) => {
    const c = [...claims];
    c[i] = { ...c[i], [field]: val };
    setData({ ...data, claims: c });
  };
  const removeClaim = (i) => {
    if (claims.length <= 1) return;
    setData({ ...data, claims: claims.filter((_, idx) => idx !== i) });
  };

  return (
    <div>
      <Guidance>
        <strong>What this is:</strong> Break your proposition into its constituent claims. Each claim should be a single, discrete assertion. Identify which are premises (foundational claims), which are intermediate conclusions (derived from premises), and which is the final conclusion. Map which claims depend on which.
      </Guidance>

      {claims.map((claim, i) => (
        <div key={i} style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "4px",
          padding: "14px",
          marginBottom: "12px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "#94a3b8", fontWeight: 600 }}>
              p{i + 1}
            </span>
            {claims.length > 1 && (
              <button onClick={() => removeClaim(i)} style={removeBtnStyle}>✕</button>
            )}
          </div>
          <TextArea
            value={claim.text}
            onChange={v => updateClaim(i, "text", v)}
            placeholder={`Claim p${i + 1}...`}
            rows={2}
          />
          <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 150 }}>
              <label style={{ ...labelStyle, fontSize: 11 }}>Role</label>
              <select
                value={claim.role}
                onChange={e => updateClaim(i, "role", e.target.value)}
                style={selectStyle}
              >
                <option value="premise">Premise</option>
                <option value="intermediate">Intermediate Conclusion</option>
                <option value="supporting">Supporting Evidence</option>
              </select>
            </div>
            <div style={{ flex: 1, minWidth: 150 }}>
              <label style={{ ...labelStyle, fontSize: 11 }}>Depends on (e.g., p1, p3)</label>
              <Input
                value={claim.dependsOn}
                onChange={v => updateClaim(i, "dependsOn", v)}
                placeholder="e.g., p1, p2"
              />
            </div>
          </div>
        </div>
      ))}

      <button onClick={addClaim} style={addBtnStyle}>+ Add Claim</button>

      <div style={{ marginTop: 20 }}>
        <label style={labelStyle}>Final Conclusion (C)</label>
        <TextArea
          value={conclusion}
          onChange={v => setData({ ...data, conclusion: v })}
          placeholder="The conclusion that follows from the claims above..."
          rows={3}
        />
      </div>

      <Warning>
        If any claim is removable without weakening the conclusion, C2 (Structural Necessity) will score ≤2. Every claim must do load-bearing work. Remove decorative rhetoric before submission.
      </Warning>
      <Warning>
        If there's a gap — an implicit assumption your conclusion depends on that isn't stated as a claim — C3 (Completeness) will catch it. Ask yourself: "Does my conclusion follow from ONLY these stated claims, or am I assuming something I haven't written down?"
      </Warning>
    </div>
  );
}

function StepTags({ data, setData }) {
  const claims = data.claims || [];
  const tags = data.tags || {};

  const setTag = (i, tag) => {
    setData({ ...data, tags: { ...tags, [i]: tag } });
  };

  return (
    <div>
      <Guidance>
        <strong>What this is:</strong> Every load-bearing claim must be tagged with its epistemic status. This is mandatory under O2. The Decision Engine will verify these tags — inflated classifications (tagging a CT claim as E) will reduce your C4 score.
      </Guidance>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {Object.entries(TAG_INFO).map(([key, info]) => (
          <div key={key} style={{
            background: `${info.color}08`,
            border: `1px solid ${info.color}20`,
            borderRadius: "4px",
            padding: "10px 12px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <TagBadge tag={key} />
              <span style={{ color: info.color, fontSize: 13, fontWeight: 600 }}>{info.label}</span>
            </div>
            <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>{info.desc}</div>
          </div>
        ))}
      </div>

      {claims.map((claim, i) => (
        <div key={i} style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "4px",
          padding: "14px",
          marginBottom: "10px",
        }}>
          <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, fontFamily: "'IBM Plex Mono', monospace" }}>
            p{i + 1}: <span style={{ color: "#cbd5e1" }}>{claim.text || "(empty)"}</span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {Object.keys(TAG_INFO).map(tag => (
              <button
                key={tag}
                onClick={() => setTag(i, tag)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "4px",
                  border: `1px solid ${tags[i] === tag ? TAG_INFO[tag].color : "rgba(255,255,255,0.1)"}`,
                  background: tags[i] === tag ? `${TAG_INFO[tag].color}20` : "transparent",
                  color: tags[i] === tag ? TAG_INFO[tag].color : "#64748b",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "'IBM Plex Mono', monospace",
                  transition: "all 0.15s",
                }}
              >
                {tag}
              </button>
            ))}
          </div>
          {tags[i] === "S" && claim.role !== "supporting" && (
            <div style={{
              marginTop: 8, padding: "8px 12px", background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)", borderRadius: 4,
              color: "#fca5a5", fontSize: 12, fontWeight: 600,
            }}>
              🚨 DISQUALIFICATION RISK — An S-tagged claim in a load-bearing position scores C4 = 0, which is an automatic NON-COMPLIANT verdict. Either downgrade this claim's role to supporting, find empirical grounding to reclassify it, or remove it from the inferential chain.
            </div>
          )}
          {tags[i] === "CT" && (
            <div style={{
              marginTop: 8, padding: "8px 12px", background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.25)", borderRadius: 4,
              color: "#fcd34d", fontSize: 12,
            }}>
              ⚡ CT claims require contingency specification — you must state what changes in your conclusion if this claim proves wrong. You'll specify this in Step IV.
            </div>
          )}
        </div>
      ))}

      <Warning>
        The most common failure pattern: treating contested claims as empirical. If reasonable scholars in the field disagree about this claim, it's CT at best — not E. Inflating epistemic status will reduce C4 and C5.
      </Warning>
    </div>
  );
}

function StepGrounding({ data, setData }) {
  const claims = data.claims || [];
  const tags = data.tags || {};
  const grounding = data.grounding || {};

  const setGrounding = (i, field, val) => {
    setData({
      ...data,
      grounding: {
        ...grounding,
        [i]: { ...(grounding[i] || {}), [field]: val }
      }
    });
  };

  return (
    <div>
      <Guidance>
        <strong>What this is:</strong> For each claim, provide its evidentiary basis. E claims need specific, citable evidence. I claims need converging evidence and the interpretive judgment involved. CT claims need the scholarly tradition and — critically — a contingency statement. Derivational claims need the inferential chain spelled out.
      </Guidance>

      {claims.map((claim, i) => {
        const tag = tags[i];
        const g = grounding[i] || {};
        return (
          <div key={i} style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "4px",
            padding: "14px",
            marginBottom: "12px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "#94a3b8", fontWeight: 600 }}>
                p{i + 1}
              </span>
              {tag && <TagBadge tag={tag} small />}
              <span style={{ fontSize: 12, color: "#64748b", flex: 1 }}>{claim.text?.slice(0, 80)}{claim.text?.length > 80 ? "..." : ""}</span>
            </div>

            <label style={{ ...labelStyle, fontSize: 11 }}>
              {tag === "E" ? "Specific Evidence (data, studies, measurements)" :
               tag === "I" ? "Converging Evidence & Interpretive Judgment" :
               tag === "CT" ? "Scholarly Tradition & Supporting Arguments" :
               tag === "S" ? "Basis for Conjecture (will not bear load)" :
               "Evidence or Derivation Chain"}
            </label>
            <TextArea
              value={g.evidence || ""}
              onChange={v => setGrounding(i, "evidence", v)}
              placeholder={
                tag === "E" ? "e.g., Gilens & Page (2014), N=1,779 policy cases, correlation of elite preferences with policy outcomes > 0.7..." :
                tag === "CT" ? "e.g., Jaynes (1976) proposes..., supported by Taylor (1989), contested by Dennett..." :
                "Describe the evidence or reasoning chain..."
              }
              rows={3}
            />

            {tag === "CT" && (
              <>
                <label style={{ ...labelStyle, fontSize: 11, marginTop: 10 }}>
                  Contingency Statement — What changes if this claim is wrong?
                </label>
                <TextArea
                  value={g.contingency || ""}
                  onChange={v => setGrounding(i, "contingency", v)}
                  placeholder="e.g., 'If reflexive consciousness is biologically constant rather than a cultural achievement, the case for institutional design influencing cognitive architecture weakens, but the structural analysis of Part III remains intact.'"
                  rows={3}
                />
                {!g.contingency && (
                  <div style={{ fontSize: 12, color: "#f59e0b", marginTop: 4 }}>
                    ⚡ Missing contingency specification will score C5 ≤ 2. The engine checks this.
                  </div>
                )}
              </>
            )}

            {claim.role !== "premise" && claim.dependsOn && (
              <>
                <label style={{ ...labelStyle, fontSize: 11, marginTop: 10 }}>
                  Derivation Chain — How does this follow from {claim.dependsOn}?
                </label>
                <TextArea
                  value={g.derivation || ""}
                  onChange={v => setGrounding(i, "derivation", v)}
                  placeholder="State the inferential steps explicitly. No suppressed premises."
                  rows={2}
                />
              </>
            )}
          </div>
        );
      })}

      <Warning>
        Enthymematic reasoning — arguments with suppressed (unstated) premises — is the #1 killer on C5. If your derivation requires an assumption you haven't stated, the engine will find it. Make every inferential step explicit.
      </Warning>
      <Warning>
        Appeal to authority is not grounding. "Expert X says so" is not evidence — the evidence Expert X cites is the evidence. Trace claims to their empirical root.
      </Warning>
    </div>
  );
}

function StepFalsification({ data, setData }) {
  const falsification = data.falsification || { conditions: "", operational: "" };
  const setF = (field, val) => setData({ ...data, falsification: { ...falsification, [field]: val } });

  return (
    <div>
      <Guidance>
        <strong>What this is:</strong> Specify concrete, operationally testable conditions under which your proposition would be weakened or falsified. C6 = 0 (no falsification conditions) is an automatic NON-COMPLIANT. C6 ≤ 1 if conditions are formally specifiable but practically untestable.
      </Guidance>

      <label style={labelStyle}>Falsification Conditions</label>
      <TextArea
        value={falsification.conditions}
        onChange={v => setF("conditions", v)}
        placeholder={"List specific conditions under which the proposition would be weakened or falsified. e.g.:\n(1) If ranked-choice voting is implemented in ≥5 U.S. states and polarization metrics show no change after two election cycles...\n(2) If candidate behavior does not shift toward median-voter positions under RCV..."}
        rows={6}
      />

      <label style={{ ...labelStyle, marginTop: 16 }}>Operational Testability — How would you actually test these?</label>
      <TextArea
        value={falsification.operational}
        onChange={v => setF("operational", v)}
        placeholder="Specify the measurement approach, data sources, and time horizon. e.g.:\n'Polarization measured by DW-NOMINATE scores, compared pre/post RCV adoption in treatment states vs. matched controls, over two full election cycles (4–8 years).'"
        rows={4}
      />

      <Warning>
        The most lethal failure pattern on C6: self-sealing logic. If your proposition is constructed so that any outcome confirms it — "if it works, I was right; if it doesn't, the opposition interfered" — the engine will score C6 = 0. Your proposition must be genuinely vulnerable to evidence.
      </Warning>
      <Warning>
        "If new evidence emerges" is not a falsification condition. What <em>specific</em> evidence? Measurable how? Testable by whom? Conditions must be operationally realizable, not formally hand-waved.
      </Warning>
    </div>
  );
}

function StepStructural({ data, setData }) {
  const structural = data.structural || { explanation: "", actors: [{ actor: "", incentive: "", behavior: "" }] };
  const setField = (field, val) => setData({ ...data, structural: { ...structural, [field]: val } });
  const addActor = () => setField("actors", [...structural.actors, { actor: "", incentive: "", behavior: "" }]);
  const updateActor = (i, field, val) => {
    const a = [...structural.actors];
    a[i] = { ...a[i], [field]: val };
    setField("actors", a);
  };
  const removeActor = (i) => {
    if (structural.actors.length <= 1) return;
    setField("actors", structural.actors.filter((_, idx) => idx !== i));
  };

  return (
    <div>
      <Guidance>
        <strong>What this is:</strong> Under O3, structural explanation must be prioritized before intentional or cognitive factors. For every outcome your proposition addresses, you must first explain it via systems, incentives, and arrangements. Then map the specific actors, their incentive gradients, and the behaviors those incentives produce.
      </Guidance>

      <label style={labelStyle}>Structural Explanation — Why does this outcome emerge?</label>
      <TextArea
        value={structural.explanation}
        onChange={v => setField("explanation", v)}
        placeholder="Explain the outcome via systems, incentives, and structural arrangements. No conspiracy. No hidden coordination. Just rational actors responding to incentive gradients..."
        rows={5}
      />

      <label style={{ ...labelStyle, marginTop: 20 }}>Actor–Incentive–Behavior Map</label>
      {structural.actors.map((a, i) => (
        <div key={i} style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr auto",
          gap: 8,
          marginBottom: 8,
          alignItems: "start",
        }}>
          <div>
            {i === 0 && <label style={{ ...labelStyle, fontSize: 10 }}>Actor</label>}
            <Input value={a.actor} onChange={v => updateActor(i, "actor", v)} placeholder="e.g., Regulators" />
          </div>
          <div>
            {i === 0 && <label style={{ ...labelStyle, fontSize: 10 }}>Incentive</label>}
            <Input value={a.incentive} onChange={v => updateActor(i, "incentive", v)} placeholder="e.g., 3–5x salary in industry" />
          </div>
          <div>
            {i === 0 && <label style={{ ...labelStyle, fontSize: 10 }}>Resulting Behavior</label>}
            <Input value={a.behavior} onChange={v => updateActor(i, "behavior", v)} placeholder="e.g., Softer enforcement" />
          </div>
          <div style={{ paddingTop: i === 0 ? 22 : 0 }}>
            {structural.actors.length > 1 && (
              <button onClick={() => removeActor(i)} style={removeBtnStyle}>✕</button>
            )}
          </div>
        </div>
      ))}
      <button onClick={addActor} style={addBtnStyle}>+ Add Actor</button>

      <Warning>
        C7 scores ≤1 if structural analysis was not even attempted. If your proposition jumps to "they planned this" or "cognitive bias explains it" without first evaluating whether incentive gradients are sufficient, the engine will flag it.
      </Warning>
      <Warning>
        C8 flags vague attributions — "the system" and "they" without specifying <em>which</em> actors face <em>which</em> incentives producing <em>which</em> behaviors. Every box in the map above should be filled with specifics.
      </Warning>
    </div>
  );
}

function StepConstraints({ data, setData }) {
  const constraints = data.constraints || { state: "", capital: "", path: "", feasibility: "" };
  const setC = (field, val) => setData({ ...data, constraints: { ...constraints, [field]: val } });

  return (
    <div>
      <Guidance>
        <strong>What this is:</strong> C9 (Constraint Realism) tests whether your proposition accounts for hard structural constraints. C9 = 0 — ignoring a binding constraint — is an automatic NON-COMPLIANT. These constraints are non-negotiable realities your proposition must survive.
      </Guidance>

      <label style={labelStyle}>State Coercive Capacity</label>
      <TextArea
        value={constraints.state}
        onChange={v => setC("state", v)}
        placeholder="How does your proposition account for the state's monopoly on legitimate force? Does your strategy assume state cooperation, neutrality, or opposition? What happens under each?"
        rows={3}
      />

      <label style={{ ...labelStyle, marginTop: 14 }}>Capital Mobility</label>
      <TextArea
        value={constraints.capital}
        onChange={v => setC("capital", v)}
        placeholder="Can capital relocate to avoid your proposed reform? How fast? What prevents jurisdictional arbitrage from undermining the proposition?"
        rows={3}
      />

      <label style={{ ...labelStyle, marginTop: 14 }}>Path Dependence</label>
      <TextArea
        value={constraints.path}
        onChange={v => setC("path", v)}
        placeholder="What existing constituencies, institutional arrangements, or historical commitments constrain feasibility? What would need to change first?"
        rows={3}
      />

      <label style={{ ...labelStyle, marginTop: 14 }}>Feasibility Assessment</label>
      <TextArea
        value={constraints.feasibility}
        onChange={v => setC("feasibility", v)}
        placeholder="Given the above constraints, is the proposition feasible? Under what conditions? What is the realistic time horizon?"
        rows={3}
      />

      <Warning>
        Aspirational proposals that assume friction-free implementation score C9 = 0. "If everyone just cooperated" is not a strategy — it's a wish. Your proposition must survive contact with state power, mobile capital, and entrenched constituencies.
      </Warning>
    </div>
  );
}

function StepCarrier({ data, setData }) {
  const carrier = data.carrier || { applicable: null, reason: "", separation: "", mechanisms: "", isolation: "", evidence: "" };
  const setC = (field, val) => setData({ ...data, carrier: { ...carrier, [field]: val } });

  return (
    <div>
      <Guidance>
        <strong>What this is:</strong> The Carrier-Medium module applies ONLY when your proposition involves institutional outcomes that reproduce across generational boundaries, replicate across structurally dissimilar domains, or reconstitute after reforms. Most propositions do NOT need this. Answer honestly — invoking it when it doesn't apply is itself a failure pattern.
      </Guidance>

      <label style={labelStyle}>Does your proposition meet any of these conditions?</label>
      <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7, marginBottom: 12, paddingLeft: 12, borderLeft: "2px solid rgba(255,255,255,0.06)" }}>
        (a) Addresses reform durability across generational or political cycles<br/>
        (b) Involves a capture pattern replicating across structurally dissimilar domains<br/>
        (c) Concerns why a reformed institutional arrangement reverted<br/>
        (d) Involves narrative-infrastructure investment as a strategic variable
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        {[
          { val: true, label: "Yes — module applies" },
          { val: false, label: "No — skip this module" },
        ].map(opt => (
          <button
            key={String(opt.val)}
            onClick={() => setC("applicable", opt.val)}
            style={{
              padding: "8px 18px",
              borderRadius: "4px",
              border: `1px solid ${carrier.applicable === opt.val ? "#3b82f6" : "rgba(255,255,255,0.1)"}`,
              background: carrier.applicable === opt.val ? "rgba(59,130,246,0.15)" : "transparent",
              color: carrier.applicable === opt.val ? "#93c5fd" : "#64748b",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {carrier.applicable === false && (
        <>
          <label style={labelStyle}>Briefly state why it doesn't apply</label>
          <TextArea
            value={carrier.reason}
            onChange={v => setC("reason", v)}
            placeholder="e.g., 'Short-term policy decision within stable institutional arrangements; structural explanation is sufficient without residual.'"
            rows={2}
          />
        </>
      )}

      {carrier.applicable === true && (
        <>
          <label style={labelStyle}>CM1: Cause/Carrier Separation</label>
          <TextArea
            value={carrier.separation}
            onChange={v => setC("separation", v)}
            placeholder="How does your proposition maintain the distinction between structural causation (WHY outcomes emerge) and carrier function (HOW outcomes reproduce)? The carrier must NOT be presented as determining outcomes."
            rows={4}
          />
          <Warning>
            CM1 = 0 is an automatic NON-COMPLIANT for the carrier assessment. If cognition or narrative is presented as <em>causing</em> institutional outcomes rather than <em>carrying</em> their reproduction, the engine will flag an O3 violation. Structure causes. Cognition carries. Do not conflate them.
          </Warning>

          <label style={{ ...labelStyle, marginTop: 14 }}>CM2: Mechanism Specificity</label>
          <TextArea
            value={carrier.mechanisms}
            onChange={v => setC("mechanisms", v)}
            placeholder="Identify SPECIFIC carrier functions (coordination, legitimation, cross-domain replication, generational reproduction) AND SPECIFIC channels (educational curricula, professional socialization, media ecosystems, legal reasoning, policy institutes)."
            rows={4}
          />

          <label style={{ ...labelStyle, marginTop: 14 }}>CM3: Template Isolation</label>
          <TextArea
            value={carrier.isolation}
            onChange={v => setC("isolation", v)}
            placeholder="Can the cognitive template be identified INDEPENDENTLY of the structural incentive it carries? Show evidence the template operates where the original structural incentive is absent or reversed."
            rows={4}
          />

          <label style={{ ...labelStyle, marginTop: 14 }}>CM4: Reproduction Evidence</label>
          <TextArea
            value={carrier.evidence}
            onChange={v => setC("evidence", v)}
            placeholder="Provide evidence of the specific reproductive phenomenon (reform reversion, cross-domain replication, generational transmission) that is DISTINGUISHABLE from what structural explanation alone would predict."
            rows={4}
          />
        </>
      )}
    </div>
  );
}

/* ─── Output Generation ─── */

function generateOutput(data) {
  const claims = data.claims || [];
  const tags = data.tags || {};
  const grounding = data.grounding || {};
  const carrier = data.carrier || {};

  let out = `PROPOSITION ENGINE OUTPUT\n${"═".repeat(50)}\n\n`;
  out += `PROPOSITION:\n${data.proposition || "(not specified)"}\n\n`;
  if (data.scope) out += `SCOPE: ${data.scope}\n\n`;

  out += `DECOMPOSITION:\n`;
  claims.forEach((c, i) => {
    const tag = tags[i] ? ` [${tags[i]}]` : "";
    out += `p${i + 1}: ${c.text}${tag} (${c.role}${c.dependsOn ? `, depends on: ${c.dependsOn}` : ""})\n`;
  });
  out += `\nConclusion C: ${data.conclusion || "(not specified)"}\n\n`;

  out += `DEPENDENCY GRAPH:\n`;
  claims.forEach((c, i) => {
    if (c.dependsOn) {
      out += `${c.dependsOn} → p${i + 1}\n`;
    }
  });
  const premises = claims.map((c, i) => c.role === "premise" || (!c.dependsOn) ? `p${i + 1}` : null).filter(Boolean);
  const intermediates = claims.map((c, i) => c.role === "intermediate" ? `p${i + 1}` : null).filter(Boolean);
  if (intermediates.length > 0) {
    out += `${intermediates.join(", ")} → C\n`;
  } else if (premises.length > 0) {
    out += `${premises.join(" ∧ ")} → C\n`;
  }
  out += `\n`;

  out += `GROUNDING:\n`;
  claims.forEach((c, i) => {
    const g = grounding[i] || {};
    out += `p${i + 1}: ${g.evidence || "(no evidence provided)"}\n`;
    if (tags[i] === "CT" && g.contingency) {
      out += `  CONTINGENCY: ${g.contingency}\n`;
    }
    if (g.derivation) {
      out += `  DERIVATION: ${g.derivation}\n`;
    }
  });
  out += `\n`;

  out += `FALSIFICATION CONDITIONS:\n`;
  out += `${data.falsification?.conditions || "(not specified)"}\n`;
  if (data.falsification?.operational) {
    out += `\nOPERATIONAL TESTABILITY:\n${data.falsification.operational}\n`;
  }
  out += `\n`;

  out += `STRUCTURAL CAUSATION:\n`;
  out += `Explanation: ${data.structural?.explanation || "(not specified)"}\n\n`;
  out += `Actor–Incentive–Behavior Map:\n`;
  (data.structural?.actors || []).forEach(a => {
    if (a.actor || a.incentive || a.behavior) {
      out += `  ${a.actor || "?"} | ${a.incentive || "?"} → ${a.behavior || "?"}\n`;
    }
  });
  out += `\n`;

  out += `CONSTRAINT ANALYSIS:\n`;
  const con = data.constraints || {};
  out += `State Coercive Capacity: ${con.state || "(not addressed)"}\n`;
  out += `Capital Mobility: ${con.capital || "(not addressed)"}\n`;
  out += `Path Dependence: ${con.path || "(not addressed)"}\n`;
  out += `Feasibility: ${con.feasibility || "(not addressed)"}\n\n`;

  out += `CARRIER-MEDIUM SCREEN:\n`;
  if (carrier.applicable === false) {
    out += `Not applicable: ${carrier.reason || "(no reason given)"}\n`;
  } else if (carrier.applicable === true) {
    out += `Applicable.\n`;
    out += `CM1 Cause/Carrier Separation: ${carrier.separation || "(not specified)"}\n`;
    out += `CM2 Mechanism Specificity: ${carrier.mechanisms || "(not specified)"}\n`;
    out += `CM3 Template Isolation: ${carrier.isolation || "(not specified)"}\n`;
    out += `CM4 Reproduction Evidence: ${carrier.evidence || "(not specified)"}\n`;
  } else {
    out += `(not assessed)\n`;
  }

  out += `\n${"═".repeat(50)}\n`;
  out += `Ready for Decision Engine evaluation.\n`;
  out += `Submit this output with: "Evaluate: [paste above]"\n`;

  return out;
}

function StepOutput({ data }) {
  const [copied, setCopied] = useState(false);
  const outputRef = useRef(null);

  const claims = data.claims || [];
  const tags = data.tags || {};
  const grounding = data.grounding || {};
  const carrier = data.carrier || {};

  // Diagnostics
  const diagnostics = [];
  if (!data.proposition) diagnostics.push({ level: "critical", msg: "No proposition statement." });
  if (claims.length === 0 || claims.every(c => !c.text)) diagnostics.push({ level: "critical", msg: "No claims decomposed." });
  if (Object.keys(tags).length < claims.filter(c => c.text).length) diagnostics.push({ level: "warn", msg: "Not all claims are epistemically tagged." });

  const sTagged = Object.entries(tags).filter(([i, t]) => t === "S" && claims[i]?.role !== "supporting");
  if (sTagged.length > 0) diagnostics.push({ level: "critical", msg: `S-tagged claim(s) in load-bearing positions (${sTagged.map(([i]) => `p${+i + 1}`).join(", ")}). C4 = 0 → NON-COMPLIANT.` });

  const ctNoContingency = Object.entries(tags).filter(([i, t]) => t === "CT" && !grounding[i]?.contingency);
  if (ctNoContingency.length > 0) diagnostics.push({ level: "warn", msg: `CT claim(s) without contingency specification (${ctNoContingency.map(([i]) => `p${+i + 1}`).join(", ")}). C5 will score ≤2.` });

  if (!data.falsification?.conditions) diagnostics.push({ level: "critical", msg: "No falsification conditions. C6 = 0 → NON-COMPLIANT." });
  if (!data.structural?.explanation) diagnostics.push({ level: "warn", msg: "No structural explanation provided. C7 at risk." });

  const emptyActors = (data.structural?.actors || []).every(a => !a.actor && !a.incentive);
  if (emptyActors) diagnostics.push({ level: "warn", msg: "No actors mapped in incentive grid. C8 at risk." });

  const con = data.constraints || {};
  if (!con.state && !con.capital && !con.path) diagnostics.push({ level: "critical", msg: "No constraints addressed. C9 = 0 → NON-COMPLIANT." });

  const output = generateOutput(data);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement("textarea");
      el.value = output;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "proposition-engine-output.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const critCount = diagnostics.filter(d => d.level === "critical").length;
  const warnCount = diagnostics.filter(d => d.level === "warn").length;

  return (
    <div>
      <Guidance>
        <strong>Pre-flight diagnostics.</strong> The engine has scanned your proposition for structural issues that will trigger scoring penalties. Fix critical issues before submission.
      </Guidance>

      {diagnostics.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: critCount > 0 ? "#ef4444" : "#f59e0b", marginBottom: 8 }}>
            {critCount > 0 ? `🚨 ${critCount} CRITICAL` : ""}{critCount > 0 && warnCount > 0 ? " · " : ""}{warnCount > 0 ? `⚡ ${warnCount} WARNING` : ""}
          </div>
          {diagnostics.map((d, i) => (
            <div key={i} style={{
              padding: "8px 12px",
              marginBottom: 4,
              borderRadius: 4,
              fontSize: 13,
              background: d.level === "critical" ? "rgba(239,68,68,0.08)" : "rgba(245,158,11,0.06)",
              border: `1px solid ${d.level === "critical" ? "rgba(239,68,68,0.2)" : "rgba(245,158,11,0.15)"}`,
              color: d.level === "critical" ? "#fca5a5" : "#fcd34d",
            }}>
              {d.level === "critical" ? "🚨" : "⚡"} {d.msg}
            </div>
          ))}
        </div>
      )}

      <div style={{
        background: "rgba(0,0,0,0.3)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 4,
        padding: "16px",
        fontFamily: "'IBM Plex Mono', 'SF Mono', monospace",
        fontSize: 12,
        lineHeight: 1.7,
        color: "#94a3b8",
        whiteSpace: "pre-wrap",
        maxHeight: 400,
        overflow: "auto",
      }} ref={outputRef}>
        {output}
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
        <button onClick={handleCopy} style={{
          ...addBtnStyle,
          background: copied ? "rgba(34,197,94,0.15)" : "rgba(59,130,246,0.1)",
          borderColor: copied ? "rgba(34,197,94,0.4)" : "rgba(59,130,246,0.3)",
          color: copied ? "#4ade80" : "#93c5fd",
        }}>
          {copied ? "✓ Copied" : "Copy to Clipboard"}
        </button>
        <button onClick={handleDownload} style={{
          ...addBtnStyle,
          background: "rgba(34,197,94,0.1)",
          borderColor: "rgba(34,197,94,0.3)",
          color: "#4ade80",
        }}>
          Download as .txt
        </button>
      </div>

      <div style={{
        marginTop: 20,
        padding: "12px 16px",
        background: "rgba(59,130,246,0.06)",
        border: "1px solid rgba(59,130,246,0.15)",
        borderRadius: 4,
        fontSize: 13,
        color: "#93c5fd",
        lineHeight: 1.6,
      }}>
        <strong>Next step:</strong> Copy or download the output above, then paste it into Claude with the prefix <code style={{ background: "rgba(0,0,0,0.3)", padding: "2px 6px", borderRadius: 3 }}>Evaluate:</code> to run the full Decision Engine protocol.
      </div>
    </div>
  );
}

/* ─── Main App ─── */

const STEP_COMPONENTS = {
  core: StepCore,
  claims: StepClaims,
  tags: StepTags,
  grounding: StepGrounding,
  falsification: StepFalsification,
  structural: StepStructural,
  constraints: StepConstraints,
  carrier: StepCarrier,
  output: StepOutput,
};

export default function PropositionEngine() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    claims: [{ text: "", role: "premise", dependsOn: "" }],
    structural: { explanation: "", actors: [{ actor: "", incentive: "", behavior: "" }] },
    carrier: { applicable: null },
  });

  const currentStep = STEPS[step];
  const StepComponent = STEP_COMPONENTS[currentStep.id];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0e17",
      color: "#e2e8f0",
      fontFamily: "'IBM Plex Sans', 'SF Pro Display', -apple-system, sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        padding: "24px 28px 20px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(0,0,0,0.2)",
      }}>
        <div style={{
          fontSize: 11,
          letterSpacing: "3px",
          textTransform: "uppercase",
          color: "#475569",
          fontWeight: 600,
          fontFamily: "'IBM Plex Mono', monospace",
          marginBottom: 6,
        }}>
          THE SOVEREIGN MIND
        </div>
        <div style={{
          fontSize: 22,
          fontWeight: 300,
          color: "#e2e8f0",
          letterSpacing: "-0.3px",
        }}>
          Proposition Engine
        </div>
      </div>

      {/* Step Nav */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        padding: "0 28px",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        background: "rgba(0,0,0,0.15)",
      }}>
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setStep(i)}
            style={{
              padding: "12px 16px",
              background: "transparent",
              border: "none",
              borderBottom: i === step ? "2px solid #3b82f6" : "2px solid transparent",
              color: i === step ? "#e2e8f0" : i < step ? "#64748b" : "#334155",
              fontSize: 11,
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontFamily: "'IBM Plex Mono', monospace",
              letterSpacing: "0.5px",
              transition: "all 0.15s",
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Step Title */}
      <div style={{ padding: "20px 28px 0" }}>
        <div style={{
          display: "flex",
          alignItems: "baseline",
          gap: 12,
          marginBottom: 4,
        }}>
          <span style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 13,
            color: "#3b82f6",
            fontWeight: 600,
          }}>
            PHASE {currentStep.label}
          </span>
          <span style={{
            fontSize: 18,
            fontWeight: 500,
            color: "#e2e8f0",
          }}>
            {currentStep.title}
          </span>
        </div>
        <div style={{
          height: 1,
          background: "linear-gradient(to right, rgba(59,130,246,0.3), transparent)",
          marginBottom: 20,
          marginTop: 8,
        }} />
      </div>

      {/* Step Content */}
      <div style={{ padding: "0 28px 28px", maxWidth: 800 }}>
        <StepComponent data={data} setData={setData} />
      </div>

      {/* Navigation */}
      <div style={{
        position: "sticky",
        bottom: 0,
        padding: "16px 28px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,14,23,0.95)",
        backdropFilter: "blur(12px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          style={{
            padding: "10px 20px",
            borderRadius: 4,
            border: "1px solid rgba(255,255,255,0.1)",
            background: "transparent",
            color: step === 0 ? "#1e293b" : "#94a3b8",
            fontSize: 13,
            fontWeight: 500,
            cursor: step === 0 ? "default" : "pointer",
            fontFamily: "'IBM Plex Mono', monospace",
          }}
        >
          ← Back
        </button>
        <span style={{
          fontSize: 12,
          color: "#334155",
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          {step + 1} / {STEPS.length}
        </span>
        <button
          onClick={() => setStep(Math.min(STEPS.length - 1, step + 1))}
          disabled={step === STEPS.length - 1}
          style={{
            padding: "10px 20px",
            borderRadius: 4,
            border: `1px solid ${step === STEPS.length - 1 ? "rgba(255,255,255,0.05)" : "rgba(59,130,246,0.4)"}`,
            background: step === STEPS.length - 1 ? "transparent" : "rgba(59,130,246,0.1)",
            color: step === STEPS.length - 1 ? "#1e293b" : "#93c5fd",
            fontSize: 13,
            fontWeight: 600,
            cursor: step === STEPS.length - 1 ? "default" : "pointer",
            fontFamily: "'IBM Plex Mono', monospace",
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
