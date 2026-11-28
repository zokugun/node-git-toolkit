import type { AsyncDResult } from '@zokugun/xtry';
import type { Change, ChangeStatus } from '#/types.js';

import { exec } from '@zokugun/exec-lite';
import { err, ok, stringifyError } from '@zokugun/xtry';

export async function listWorkingTreeChanges(cwd: string): AsyncDResult<Change[]> {
	const result = await exec('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { cwd });

	if(result.fails) {
		return err(stringifyError(result.error));
	}

	const records = result.value.stdout.split('\0');
	const changes: Change[] = [];

	for(let index = 0; index < records.length; index++) {
		const record = records[index];

		if(record.length < 4) {
			continue;
		}

		const porcelainStatus = record.slice(0, 2);
		const path = record.slice(3);
		const status = toChangeStatus(porcelainStatus);

		changes.push({ path, status });

		if(porcelainStatus.includes('R') || porcelainStatus.includes('C')) {
			index++;
		}
	}

	return ok(changes);
}

function toChangeStatus(status: string): ChangeStatus {
	if(status === '??') {
		return 'untracked';
	}

	if(status.includes('U')) {
		return 'unmerged';
	}

	if(status.includes('R')) {
		return 'renamed';
	}

	if(status.includes('C')) {
		return 'copied';
	}

	if(status.includes('T')) {
		return 'type-changed';
	}

	if(status.includes('A')) {
		return 'added';
	}

	if(status.includes('D')) {
		return 'deleted';
	}

	return 'modified';
}
