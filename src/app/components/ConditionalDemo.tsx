import { useState } from "react";

export function ConditionalDemo() {
  const [input, setInput] = useState(1);
  const positive = 2 * Math.max(input, 0);
  const negative = Math.max(-input, 0);
  return <figure className="demo">
    <figcaption><small>Mathematical demonstration · constructed example</small><h3>Which route carries the response?</h3></figcaption>
    <p>Consider two bias-free ReLU routes from one input to a scalar output. Their contributions are 2 max(x, 0) and max(−x, 0). Squaring their weight products gives structural masses of 4/5 and 1/5. Keep the weights fixed and vary the input relative to the reference x = 0.</p>
    <label htmlFor="condition">Input x <output>{input}</output></label>
    <input id="condition" type="range" min="-2" max="2" step=".25" value={input} onChange={e=>setInput(Number(e.target.value))}/>
    <table><thead><tr><th>Route</th><th>Structural mass</th><th>Response</th><th>Response mass</th></tr></thead>
      <tbody>{[positive,negative].map((value,i)=><tr key={i}><th>{i===0?"Positive":"Negative"}</th><td>{i===0?"0.8":"0.2"}</td><td>{value}</td><td>{input===0?"Undefined":value>0?"1":"0"}</td></tr>)}</tbody></table>
    <p>{input===0?"At the reference both responses vanish. There is no positive total to normalise.":"Only one route responds to this input. Its share of the squared finite response is one, even though both routes have positive structural mass."}</p>
  </figure>;
}
