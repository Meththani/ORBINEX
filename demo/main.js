import '../src/shared/outcome-evaluator.js';
import { mountApp } from '../frontend/src/app.js';
import { createDemoPlatform } from '../frontend/src/demo-platform.js';
import '../frontend/src/styles.css';

mountApp(createDemoPlatform());
