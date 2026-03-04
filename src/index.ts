#!/usr/bin/env node

import { CLI } from './cli';

const cli = new CLI();
cli.initialize();
cli.run();
