// ==========
function BlockToChunk(n)
{
	var n0 = n;
	if (n < 0)
		n0 = Math.abs(n) - 1;
	var n1 = n0/32 | 0;
	n1 *= 32;
	if (n < 0)
		n1 = -n1 - 32;
	var n2 = n1 + 31;
	return { start: n1, end: n2 };
}

function GetChunk(x,z)
{
    var ChunkX = BlockToChunk(x);
    var ChunkZ = BlockToChunk(z);
    console.log( "Block %o,%o -> Blocks %o...%o , %o...%o"
	, x, z
	, ChunkX.start, ChunkX.end
	, ChunkZ.start, ChunkZ.end );
}
