const getVoteScore = (voteType) => {
  if (voteType === "UPVOTE") {
    return 2;
  }

  if (voteType === "DOWNVOTE") {
    return -1;
  }

  return 0;
};

export const updateReputationForVote = async (
  tx,
  authorId,
  oldVoteType,
  newVoteType,
) => {
  const oldScore = getVoteScore(oldVoteType);
  const newScore = getVoteScore(newVoteType);

  const difference = newScore - oldScore;

  if (difference === 0) {
    return;
  }

  await tx.user.update({
    where: { id: authorId },
    data: {
      reputation: {
        increment: difference,
      },
    },
  });
};
