import * as React from 'react'
import { assembly } from 'tscircuit'
import { TentingStand } from './src/TentingStand'
/** Select half and 5/10/15° here; PCB entries stay flat for electrical inspection. */
export default ()=><assembly.device name="OPTIONAL_TENTING_STAND"><TentingStand half="left" angle={10}/></assembly.device>
