
"use client";

import { useState, useEffect } from "react";

const cuvs = [
  {
    name: "Purchase Orders",
    tasks: [
      "Approve PO-2048 · $6,240",
      "Review revised supplier terms"
    ],
    activity: [
      "PO-2046 sent to supplier",
      "Supplier confirmation received",
      "Purchase order reconciled"
    ]
  },
  {
    name: "Customer Orders",
    tasks: [
      "Resolve insufficient stock · CO-182",
      "Approve revised delivery date"
    ],
    activity: [
      "Order CO-179 allocated",
      "Picking request issued",
      "Customer confirmation sent"
    ]
  },
  {
    name: "Stock Transfer Requests",
    tasks: [
      "Approve transfer · 350 units",
      "Review destination capacity"
    ],
    activity: [
      "Transfer TR-082 authorised",
      "Warehouse picking completed",
      "Stock movement recorded"
    ]
  },
  {
    name: "Replenishment Requests",
    tasks: [
      "Approve replenishment · SKU-1042",
      "Review proposed order quantity"
    ],
    activity: [
      "Safety stock requirements checked",
      "Replenishment request generated",
      "Purchase order prepared"
    ]
  },
  {
    name: "Return Requests",
    tasks: [
      "Approve return · RR-028",
      "Review damaged goods report"
    ],
    activity: [
      "Return collection arranged",
      "Returned goods inspected",
      "Inventory adjustment completed"
    ]
  }
];

const times = ["09:42", "09:18", "08:00"];

export default function CUVInterface() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motion.matches) return;

    const timer = window.setTimeout(() => {
      setSelected(current => (current + 1) % cuvs.length);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [selected]);

  const current = cuvs[selected];

  return (
    <div
      className="cuv-interface"
    >
      <div className="cuv-window-bar">
        <div className="cuv-window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        
      </div>

      <div className="cuv-interface-body">
        <div className="cuv-sidebar">
          <div className="cuv-sidebar-label">
            YOUR OPERATIONS
          </div>

          {cuvs.map((cuv, index) => (
            <div
              
              key={cuv.name}
              className={
                "cuv-nav-item" +
                (selected === index ? " active" : "")
              }
              
              
            >
              <span className="cuv-indicator" />
              <span>{cuv.name}</span>
            </div>
          ))}
        </div>

        <div className="cuv-content">
          <div className="cuv-panel" key={selected}>
            <h3 className="cuv-panel-title">
              {current.name}
            </h3>

            <div className="cuv-section-heading">
              <h4>Needs attention</h4>
              <span className="cuv-task-count">
                {current.tasks.length}
              </span>
            </div>

            <div className="cuv-tasks">
              {current.tasks.map(task => (
                <div className="cuv-task" key={task}>
                  <span className="cuv-warning">◉</span>
                  <span className="cuv-task-text">{task}</span>
                  <span className="cuv-task-arrow">›</span>
                </div>
              ))}
            </div>

            <div className="cuv-activity">
              <div className="cuv-section-heading">
                <h4>Activity log</h4>
                <span className="cuv-period">
                  Last 24h ⌄
                </span>
              </div>

              {current.activity.map((activity, index) => (
                <div className="cuv-log" key={activity}>
                  <span className="cuv-check">✓</span>
                  <span className="cuv-log-text">
                    {activity}
                  </span>
                  <time>{times[index]}</time>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
