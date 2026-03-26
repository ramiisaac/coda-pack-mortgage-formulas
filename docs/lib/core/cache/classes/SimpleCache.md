[**coda-mlo-i**](../../../../README.md)

***

Defined in: [src/lib/core/cache.ts:8](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/core/cache.ts#L8)

## Type Parameters

### K

`K`

### V

`V`

## Constructors

### Constructor

> **new SimpleCache**\<`K`, `V`\>(`maxSize`, `ttlMs`): `SimpleCache`\<`K`, `V`\>

Defined in: [src/lib/core/cache.ts:13](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/core/cache.ts#L13)

#### Parameters

##### maxSize

`number` = `1000`

##### ttlMs

`number` = `0`

#### Returns

`SimpleCache`\<`K`, `V`\>

## Methods

### get()

> **get**(`key`): `undefined` \| `V`

Defined in: [src/lib/core/cache.ts:18](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/core/cache.ts#L18)

#### Parameters

##### key

`K`

#### Returns

`undefined` \| `V`

***

### set()

> **set**(`key`, `value`): `void`

Defined in: [src/lib/core/cache.ts:33](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/core/cache.ts#L33)

#### Parameters

##### key

`K`

##### value

`V`

#### Returns

`void`

***

### memo()

> **memo**(`key`, `producer`): `V`

Defined in: [src/lib/core/cache.ts:46](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/core/cache.ts#L46)

#### Parameters

##### key

`K`

##### producer

() => `V`

#### Returns

`V`

***

### clear()

> **clear**(): `void`

Defined in: [src/lib/core/cache.ts:55](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/core/cache.ts#L55)

#### Returns

`void`

***

### size()

> **size**(): `number`

Defined in: [src/lib/core/cache.ts:59](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/core/cache.ts#L59)

#### Returns

`number`
