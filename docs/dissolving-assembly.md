# Dissolving Assembly

The philosophy behind the hero background (`src/components/NodeField.jsx`).

Nothing in this piece is finished. A circle is only a system at rest, holding its shape for as long as it is useful. Then its outline loosens, parts into arcs, and lets go. What looked whole was always made of lines waiting to become something else.

The algorithm gives every node a short life in three phases: it grows, holds, and dissolves. On dissolving it scatters strands in evenly spread, slightly disturbed directions. A strand is the old outline pulled straight. Its head runs ahead and its tail follows late, so the line stretches, travels and contracts before curling into the next circle. The network is never drawn; it is only ever passing through.

Growth is held in balance by population. A sparse field scatters freely, two or three strands at a time. A crowded one passes on a single strand, and strands that would leave the frame are lost. New nodes appear only when the field thins. The meticulous tuning is in these limits: enough connection to read as a system, enough emptiness to keep the words in front of it legible.

Every choice comes from one seeded sequence. The seed is 1977, so each visitor sees the same composition unfold. Changing `PARAMS.seed` gives another print from the same plate; reach, hold and travel change its temperament.

The quiet idea underneath is the company's own: software taken apart, understood, and assembled again as something better connected.
