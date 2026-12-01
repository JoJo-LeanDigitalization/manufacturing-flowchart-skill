# Equipment lifecycle

**Official single-page V1.6 example, “Equipment Downtime, Repair, and Restart.”** Use the single-page diagram below. Follow a protective stop on machine M-07, issue of spare part B-04, repair and trial run, first-article release, production restart, and closure of maintenance work order T-017.

[Full single-page preview](../../assets/examples/equipment.png) · [Single-page editable source](../../assets/examples/equipment.drawio)

### Case and business materials

The production operator opens T-017 after M-07 makes a protective stop. The maintenance technician submits a request to the team lead for one B-04 bearing. Team lead approval and the storekeeper's stock check start in parallel. WMS creates one stock issue note for the request when approval and full stock availability are both confirmed for that same request. If the part is missing, wait for delivery and recheck stock against the original request. If the request is denied, stop waiting for stock, block issue, and keep the machine stopped.

The storekeeper hands over the bearing against the stock issue note. The technician signs for the physical bearing and the note. WMS then posts the issue against the signed note, and the technician begins the first repair. After a trial run, the technician records the result on the original T-017 and hands it to Quality Inspection. If the first article fails, the inspector records the result on T-017 and returns the original work order for another repair and trial run. If the first article passes, the inspector issues a permit for this restart of this machine. The production supervisor restarts under that permit, records the time, and returns the work order. The technician records downtime and actual spare-part consumption, verifies both are complete, and closes the work order.

Roles, identifiers, and records are fictional training assumptions. The earlier three-page exercise from equipment selection to asset retirement and its source drawings are in the project archive.

### P · Distinguish the three tracked objects

| Object | Scope in this diagram |
| --- | --- |
| Machine M-07 | From the protective stop and restart restriction to production restart under a signed permit. |
| Maintenance work order T-017 | From opening by the production operator to closure after the technician verifies that downtime and actual spare-part consumption are recorded. |
| B-04 issue request | From the request for one bearing to either denial with issue blocked, or issue note creation, signed receipt, and stock posting once the same request is approved and the part is available. |

### D · Distinguish the stock readiness join from the repair entry

Follow approval and the stock check separately for one issue request. Find where “Request approved” and “Part ready” join, and confirm that both are required before WMS generates the stock issue note. Find the two outgoing lines after the technician signs for the bearing. One goes to WMS stock issue posting and the other to the first repair.

Trace both inspection outcomes in the repair section. Signing for the spare part and receiving the original T-017 back after a first-article failure both lead to the repair entry. When the first article passes, follow the signed permit to the production supervisor's restart step, then follow the returned work order to the closure check.

### C · Cover the answers and follow the arrows

| Reading question | What to verify on the single-page diagram |
| --- | --- |
| The request is approved, but the storekeeper still has no B-04. Does WMS generate a note now? | The request is still waiting for the part, and WMS creates 0 notes. When the bearing arrives, the storekeeper rechecks stock against the original request. WMS creates the note when the request is both approved and fully stocked. |
| The team lead denies the issue request. What are the states of M-07 and the request? | The request is denied, waiting for stock stops, and issue is blocked. M-07 remains stopped, and the original T-017 remains pending parts. |
| What two activities begin after the technician signs? Where does the process return if the first article fails? | WMS posts against the signed stock issue note, and the technician starts the first repair. After a first-article failure, the original T-017 returns to the repair entry for another repair, trial run, and inspection. |
| M-07 restarted under its permit, but actual spare-part consumption is still missing. Can T-017 close? | T-017 stays open. The technician completes the actual spare-part consumption and downtime records before closure. |

### A · Retrace two scenarios after editing

In a copy of the single-page diagram, trace the original T-017 back through repair and another inspection. Then trace a restart with a signed permit and actual consumption still missing. Use the diagram's 08:20 stop and 09:05 restart to calculate 45 minutes of downtime. Move the maintenance Action box near the repeat repair entry, save, and reopen. Check that signed receipt of the part and return of the original work order still lead to the same repair action.

## Public source

The reference is NIST's production-system lifecycle for design, deployment, operation and maintenance, and retirement. The exercise focuses on one machine tool. Asset card numbers and scrap authorization come from the fictional materials. [NISTIR 8107, Figure 3](https://nvlpubs.nist.gov/nistpubs/ir/2016/nist.ir.8107.pdf)

<a id="任一路与全部到齐"></a>
<a id="any-route-or-all-ready"></a>
## Either route or all conditions met

On the single-page diagram, find the two paths into the repair action. Signed receipt of the spare part starts the first repair. The original T-017 can also return to that action after a first-article failure. Trace the incoming route that applies to the current case.

Then find the two paths into WMS stock issue note creation. The same issue request must be approved and all parts must be ready. If the team lead has approved it and one part is still missing, WMS creates 0 notes. Follow the wait for parts back to the original request. Once the storekeeper confirms availability, pass through the join bar and create one note against the original request number. [Split and merge shapes and components](../connections.md#merge-and-join)
