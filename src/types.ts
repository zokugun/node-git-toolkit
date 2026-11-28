import type { DResult } from '@zokugun/xtry';

export type Change = {
	path: string;
	status: ChangeStatus;
}

export type ChangeStatus = 'added' | 'modified' | 'deleted' | 'renamed' | 'copied' | 'type-changed' | 'unmerged' | 'untracked';

export type ChangeSummary = {
	staged: boolean;
	unstaged: boolean;
	untracked: boolean;
}

export type GithubRepo = {
  owner: string
  repo: string
}

export type GitTokens = {
	branch: string;
	commitId: string;
	distance: string;
}

export type Stash = {
	hash: string;
	name: string;
	selector: string;
}

export type TxAction = (cwd: string) => Promise<DResult<void, string>>;

export type TxOptions = {
	branchMode?: 'any' | 'only-main' | 'switch-main'
	cwd: string;
	keepCopies?: boolean;
	remote?: string;
};
